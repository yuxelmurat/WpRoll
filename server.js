const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { neon } = require('@neondatabase/serverless');

// .env dosyasını ekstra bağımlılık olmadan yükle
const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (!m || process.env[m[1]]) continue;
    process.env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2');
  }
}

const PORT = Number(process.env.PORT || 3000);
const DATABASE_URL = process.env.DATABASE_URL || '';
const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID || '';
const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const COOKIE = 'sk_session';

const sql = DATABASE_URL ? neon(DATABASE_URL) : null;
let schemaReady = false;

async function ensureSchema() {
  if (!sql || schemaReady) return;
  await sql`
    CREATE TABLE IF NOT EXISTS sk_users (
      id TEXT PRIMARY KEY,
      email TEXT NOT NULL UNIQUE,
      name TEXT,
      picture TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      last_login_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
  await sql`
    CREATE TABLE IF NOT EXISTS sk_projects (
      user_id TEXT PRIMARY KEY REFERENCES sk_users(id) ON DELETE CASCADE,
      data JSONB NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
  await sql`
    CREATE TABLE IF NOT EXISTS sk_conversations (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES sk_users(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      kind TEXT NOT NULL DEFAULT 'dm',
      message_count INTEGER NOT NULL DEFAULT 0,
      data JSONB NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
  await sql`
    CREATE INDEX IF NOT EXISTS sk_conversations_user_updated_idx
    ON sk_conversations (user_id, updated_at DESC)
  `;
  schemaReady = true;
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.woff2': 'font/woff2',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

const sign = val => crypto.createHmac('sha256', SESSION_SECRET).update(val).digest('base64url');

function makeSession(user) {
  const payload = Buffer.from(JSON.stringify({
    id: user.id,
    email: user.email,
    name: user.name,
    picture: user.picture,
    exp: Date.now() + 1000 * 60 * 60 * 24 * 14,
  })).toString('base64url');
  return `${payload}.${sign(payload)}`;
}

function readSession(req) {
  const raw = req.headers.cookie?.split(';').map(s => s.trim()).find(s => s.startsWith(`${COOKIE}=`))?.slice(COOKIE.length + 1);
  if (!raw) return null;
  const [payload, sig] = raw.split('.');
  if (!payload || !sig) return null;
  const expected = sign(payload);
  if (sig.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
  return data.exp > Date.now() ? data : null;
}

function sendJson(res, status, body, extraHeaders = {}) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', ...extraHeaders });
  res.end(JSON.stringify(body));
}

async function readBody(req) {
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    total += chunk.length;
    if (total > 5 * 1024 * 1024) throw new Error('Payload too large');
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
}

async function verifyGoogleToken(idToken) {
  const r = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(idToken)}`);
  if (!r.ok) throw new Error('Google token doğrulanamadı.');
  const info = await r.json();
  if (GOOGLE_CLIENT_ID && info.aud !== GOOGLE_CLIENT_ID) throw new Error('Geçersiz Google Client ID.');
  if (info.email_verified !== 'true') throw new Error('E-posta doğrulanmamış.');
  return {
    id: info.sub,
    email: info.email,
    name: info.name || info.email,
    picture: info.picture || '',
  };
}

async function handleApi(req, res, pathname) {
  if (req.method === 'GET' && pathname === '/api/config') {
    return sendJson(res, 200, { googleClientId: GOOGLE_CLIENT_ID, dbEnabled: !!sql });
  }

  if (req.method === 'POST' && pathname === '/api/auth/google') {
    const { credential } = await readBody(req);
    if (!credential) return sendJson(res, 400, { error: 'Kimlik doğrulama jetonu eksik.' });
    const user = await verifyGoogleToken(credential);
    if (sql) {
      await ensureSchema();
      await sql`
        INSERT INTO sk_users (id, email, name, picture, last_login_at)
        VALUES (${user.id}, ${user.email}, ${user.name}, ${user.picture}, NOW())
        ON CONFLICT (id) DO UPDATE SET
          email = EXCLUDED.email,
          name = EXCLUDED.name,
          picture = EXCLUDED.picture,
          last_login_at = NOW()
      `;
    }
    const token = makeSession(user);
    return sendJson(res, 200, { user }, {
      'Set-Cookie': `${COOKIE}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=1209600`,
    });
  }

  if (req.method === 'POST' && pathname === '/api/auth/logout') {
    return sendJson(res, 200, { ok: true }, {
      'Set-Cookie': `${COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`,
    });
  }

  const session = readSession(req);
  if (!session) return sendJson(res, 401, { error: 'Oturum açmanız gerekiyor.' });

  if (req.method === 'GET' && pathname === '/api/auth/me') {
    return sendJson(res, 200, { user: session });
  }

  if (pathname === '/api/conversations') {
    if (!sql) return sendJson(res, 200, { conversations: [], dbEnabled: false });
    await ensureSchema();
    if (req.method === 'GET') {
      const rows = await sql`
        SELECT id, title, kind, message_count AS "messageCount", created_at AS "createdAt", updated_at AS "updatedAt"
        FROM sk_conversations
        WHERE user_id = ${session.id}
        ORDER BY updated_at DESC
        LIMIT 50
      `;
      return sendJson(res, 200, { conversations: rows, dbEnabled: true });
    }
  }

  if (pathname.startsWith('/api/conversations/')) {
    const convId = decodeURIComponent(pathname.slice('/api/conversations/'.length));
    if (!convId) return sendJson(res, 400, { error: 'Geçersiz konuşma kimliği.' });
    if (!sql) return sendJson(res, 200, { ok: true, dbEnabled: false });
    await ensureSchema();

    if (req.method === 'GET') {
      const rows = await sql`
        SELECT id, title, kind, message_count AS "messageCount", data, created_at AS "createdAt", updated_at AS "updatedAt"
        FROM sk_conversations
        WHERE id = ${convId} AND user_id = ${session.id}
      `;
      if (!rows[0]) return sendJson(res, 404, { error: 'Konuşma bulunamadı.' });
      return sendJson(res, 200, { conversation: rows[0] });
    }

    if (req.method === 'PUT') {
      const { project } = await readBody(req);
      if (!project || typeof project !== 'object') return sendJson(res, 400, { error: 'Geçersiz proje verisi.' });
      const kind = project.type === 'group' ? 'group' : 'dm';
      const title = (kind === 'group' ? project.group?.name : project.people?.[0]?.name)?.trim() || 'İsimsiz sohbet';
      const messageCount = Array.isArray(project.messages) ? project.messages.length : 0;
      const rows = await sql`
        INSERT INTO sk_conversations (id, user_id, title, kind, message_count, data, updated_at)
        VALUES (${convId}, ${session.id}, ${title}, ${kind}, ${messageCount}, ${JSON.stringify(project)}::jsonb, NOW())
        ON CONFLICT (id) DO UPDATE SET
          title = EXCLUDED.title,
          kind = EXCLUDED.kind,
          message_count = EXCLUDED.message_count,
          data = EXCLUDED.data,
          updated_at = NOW()
        WHERE sk_conversations.user_id = ${session.id}
        RETURNING updated_at AS "updatedAt"
      `;
      return sendJson(res, 200, { ok: true, id: convId, updatedAt: rows[0]?.updatedAt });
    }

    if (req.method === 'DELETE') {
      await sql`DELETE FROM sk_conversations WHERE id = ${convId} AND user_id = ${session.id}`;
      return sendJson(res, 200, { ok: true });
    }
  }

  if (pathname === '/api/project') {
    if (!sql) return sendJson(res, 200, { project: null, dbEnabled: false });
    await ensureSchema();

    if (req.method === 'GET') {
      const rows = await sql`SELECT data FROM sk_projects WHERE user_id = ${session.id}`;
      return sendJson(res, 200, { project: rows[0]?.data ?? null, dbEnabled: true });
    }
    if (req.method === 'PUT') {
      const { project } = await readBody(req);
      if (!project || typeof project !== 'object') return sendJson(res, 400, { error: 'Geçersiz proje verisi.' });
      await sql`
        INSERT INTO sk_projects (user_id, data, updated_at)
        VALUES (${session.id}, ${JSON.stringify(project)}::jsonb, NOW())
        ON CONFLICT (user_id) DO UPDATE SET data = EXCLUDED.data, updated_at = NOW()
      `;
      return sendJson(res, 200, { ok: true });
    }
    if (req.method === 'DELETE') {
      await sql`DELETE FROM sk_projects WHERE user_id = ${session.id}`;
      return sendJson(res, 200, { ok: true });
    }
  }

  return sendJson(res, 404, { error: 'Bulunamadı.' });
}

function serveStatic(res, pathname) {
  const rel = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  const filePath = path.resolve(__dirname, rel);
  if (!filePath.startsWith(__dirname) || rel.startsWith('.env') || rel === 'server.js' || rel === 'package.json') {
    res.writeHead(403);
    return res.end('Forbidden');
  }
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404);
    return res.end('Not Found');
  }
  const ext = path.extname(filePath);
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  try {
    if (url.pathname.startsWith('/api/')) return await handleApi(req, res, url.pathname);
    return serveStatic(res, url.pathname);
  } catch (err) {
    console.error(err);
    return sendJson(res, 500, { error: err.message || 'Sunucu hatası.' });
  }
});

server.listen(PORT, () => {
  console.log(`Sohbet Kurgu sunucusu http://localhost:${PORT} adresinde çalışıyor`);
  console.log(`Google OAuth: ${GOOGLE_CLIENT_ID ? 'Aktif' : 'Önizleme (.env eksik)'} | Neon DB: ${sql ? 'Bağlı' : 'Devre dışı (.env eksik)'}`);
});
