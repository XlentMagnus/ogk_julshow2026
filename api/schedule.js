// GET    /api/schedule -> programmet (sparad version, annars public/schedule.json)
// PUT    /api/schedule -> spara ändrat program (kräver nyckel)
// DELETE /api/schedule -> återställ till public/schedule.json (kräver nyckel)
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { KEYS, getJSON, setJSON, del, json, checkAdmin } from './_store.js';
import { loadState } from './state.js';

const LIMITS = { items: 200, event: 80, name: 120, detail: 120, trainers: 400 };

// Ursprungsprogrammet. vercel.json tar med filen i funktionen (includeFiles).
async function loadDefault() {
  const data = JSON.parse(await readFile(path.join(process.cwd(), 'public', 'schedule.json'), 'utf8'));
  data.items = (data.items || []).map((item, i) => ({ id: `s${i}`, ...item }));
  return { ...data, version: 'standard' };
}

async function loadSchedule(request) {
  return (await getJSON(KEYS.schedule)) || loadDefault();
}

const text = (value, max) => (typeof value === 'string' ? value.trim().slice(0, max) : '');

function clean(body, fallbackLogo) {
  if (!body || !Array.isArray(body.items)) throw new Error('Programmet saknar punkter.');
  if (body.items.length > LIMITS.items) throw new Error(`Högst ${LIMITS.items} punkter.`);
  const seen = new Set();
  const items = body.items.map((raw, i) => {
    let id = text(raw.id, 40) || `n${Date.now().toString(36)}${i}`;
    if (seen.has(id)) id = `${id}-${i}`;
    seen.add(id);
    const item = { id, name: text(raw.name, LIMITS.name) };
    if (raw.type === 'pause') {
      item.type = 'pause';
      item.name ||= 'Paus';
    } else {
      const nr = Number(raw.nr);
      if (raw.nr !== '' && raw.nr != null && Number.isInteger(nr) && nr >= 0 && nr < 1000) item.nr = nr;
    }
    const detail = text(raw.detail, LIMITS.detail);
    const trainers = text(raw.trainers, LIMITS.trainers);
    if (detail) item.detail = detail;
    if (trainers && item.type !== 'pause') item.trainers = trainers;
    return item;
  });
  const logo = typeof body.logo === 'string' && body.logo.startsWith('/') ? body.logo : fallbackLogo;
  const startTime = /^([01]\d|2[0-3]):[0-5]\d$/.test(body.startTime) ? body.startTime : '';
  return { event: text(body.event, LIMITS.event), startTime, logo: logo ?? null, items };
}

// Behåll markeringen på samma punkt även om ordningen ändrats.
async function syncState(oldSchedule, newSchedule) {
  const state = await loadState();
  const currentId = oldSchedule.items[state.index]?.id;
  let index = newSchedule.items.findIndex((item) => item.id === currentId);
  if (index < 0) index = Math.min(state.index, Math.max(0, newSchedule.items.length - 1));
  const next = { ...state, index, scheduleVersion: newSchedule.version, updatedAt: Date.now() };
  if (index !== state.index && state.visible) next.showId = state.showId + 1;
  await setJSON(KEYS.state, next);
  return next;
}

export async function GET(request) {
  try {
    return json(await loadSchedule(request));
  } catch (err) {
    return json({ error: err.message }, 500);
  }
}

export async function PUT(request) {
  const denied = checkAdmin(request);
  if (denied) return denied;
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Ogiltig JSON.' }, 400);
  }
  try {
    const current = await loadSchedule(request);
    if (body.baseVersion && body.baseVersion !== current.version) {
      return json({ error: 'Programmet har ändrats av någon annan sedan du öppnade det. Ladda om sidan och gör ändringen igen.', current }, 409);
    }
    let next;
    try {
      next = clean(body, current.logo);
    } catch (err) {
      return json({ error: err.message }, 400);
    }
    next.version = Date.now().toString(36);
    await setJSON(KEYS.schedule, next);
    const state = await syncState(current, next);
    return json({ schedule: next, state });
  } catch (err) {
    return json({ error: err.message }, 500);
  }
}

export async function DELETE(request) {
  const denied = checkAdmin(request);
  if (denied) return denied;
  try {
    const current = await loadSchedule(request);
    await del(KEYS.schedule);
    const next = await loadDefault();
    next.version = `standard-${Date.now().toString(36)}`;
    const state = await syncState(current, next);
    return json({ schedule: next, state });
  } catch (err) {
    return json({ error: err.message }, 500);
  }
}
