// Gemensamt för API:erna: lagring i Upstash Redis (eller minnet lokalt), svar och nyckelkontroll.
// Filer som börjar med _ blir inte egna API-adresser på Vercel.

export const KEYS = { state: 'julshow:state', schedule: 'julshow:schedule' };

// Hittar Upstash-variablerna oavsett prefix, t.ex. KV_REST_API_URL eller STORAGE_JULSHOW_KV_REST_API_URL.
// Läs-tokenet (…_READ_ONLY_TOKEN) används aldrig, eftersom det inte kan spara.
function redisConfig() {
  const env = process.env;
  const pairs = [['UPSTASH_REDIS_REST_URL', 'UPSTASH_REDIS_REST_TOKEN']];
  for (const key of Object.keys(env).sort()) {
    if (key.endsWith('KV_REST_API_URL')) pairs.unshift([key, key.replace(/KV_REST_API_URL$/, 'KV_REST_API_TOKEN')]);
  }
  for (const [urlKey, tokenKey] of pairs) {
    if (env[urlKey] && env[tokenKey]) return { url: env[urlKey], token: env[tokenKey] };
  }
  return null;
}

async function redis(command) {
  const { url, token } = redisConfig();
  const res = await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(command),
  });
  if (!res.ok) throw new Error(`Redis svarade ${res.status}`);
  return (await res.json()).result;
}

const memory = (globalThis.__julshowStore ??= new Map());

export async function getJSON(key) {
  if (!redisConfig()) return memory.has(key) ? structuredClone(memory.get(key)) : null;
  const raw = await redis(['GET', key]);
  return raw ? JSON.parse(raw) : null;
}

export async function setJSON(key, value) {
  if (!redisConfig()) return void memory.set(key, structuredClone(value));
  await redis(['SET', key, JSON.stringify(value)]);
}

export async function del(key) {
  if (!redisConfig()) return void memory.delete(key);
  await redis(['DEL', key]);
}

export function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store, max-age=0',
      'X-Store': redisConfig() ? 'redis' : 'memory',
    },
  });
}

// Returnerar ett felsvar om nyckeln saknas eller är fel, annars null.
export function checkAdmin(request) {
  const adminKey = process.env.ADMIN_KEY;
  if (!adminKey && process.env.VERCEL) return json({ error: 'ADMIN_KEY saknas i Vercels miljövariabler.' }, 500);
  if (adminKey && request.headers.get('x-admin-key') !== adminKey) return json({ error: 'Fel eller saknad nyckel.' }, 401);
  return null;
}
