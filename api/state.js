// GET  /api/state  -> aktuellt läge för grafiken (läses av overlay och styrsida)
// POST /api/state  -> uppdatera läget (kräver header x-admin-key när ADMIN_KEY är satt)
import { KEYS, getJSON, setJSON, json, checkAdmin } from './_store.js';

const THEMES = ['jul'];
export const DEFAULT_STATE = { index: 0, visible: false, showId: 0, autoHide: 0, theme: 'jul', scheduleVersion: '', updatedAt: 0 };

export async function loadState() {
  return { ...DEFAULT_STATE, ...((await getJSON(KEYS.state)) || {}) };
}

export async function GET() {
  try {
    return json(await loadState());
  } catch (err) {
    return json({ error: err.message }, 500);
  }
}

export async function POST(request) {
  const denied = checkAdmin(request);
  if (denied) return denied;

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Ogiltig JSON.' }, 400);
  }

  try {
    const current = await loadState();
    const next = { ...current };

    if (Number.isInteger(body.index) && body.index >= 0 && body.index < 500) next.index = body.index;
    if (typeof body.visible === 'boolean') next.visible = body.visible;
    if (THEMES.includes(body.theme)) next.theme = body.theme;
    if (typeof body.autoHide === 'number') next.autoHide = Math.max(0, Math.min(120, Math.round(body.autoHide)));

    // showId räknas upp när grafiken ska (om)animeras in.
    const changedWhileVisible = next.visible && (next.index !== current.index || !current.visible);
    if (changedWhileVisible || (next.visible && body.replay === true)) next.showId = current.showId + 1;

    next.updatedAt = Date.now();
    await setJSON(KEYS.state, next);
    return json(next);
  } catch (err) {
    return json({ error: err.message }, 500);
  }
}
