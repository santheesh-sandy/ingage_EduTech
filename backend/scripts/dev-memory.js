// Try the backend without installing MongoDB: a temporary in-memory database (everything is lost when it stops).
//   npm run dev:memory        (first run downloads a MongoDB binary, about 100 MB)
// Signs up admin@ingage.test with password Admin12345 and makes it staff, so Admin can be tested at once.
import { MongoMemoryServer } from 'mongodb-memory-server';
import { loadDotEnv, readConfig } from '../src/config/env.js';
import { connect } from '../src/config/database.js';
import { createApp } from '../src/app.js';

loadDotEnv();
const mongo = await MongoMemoryServer.create();
const config = readConfig({ ...process.env, MOCK_AI: process.env.MOCK_AI || '1' });
const { db } = await connect(mongo.getUri(), 'ingage_dev');
if (process.env.SEED !== '0') await (await import('./seed-courses.js')).seedCourses({ quiet: true });
const { app } = createApp({ config });
app.listen(config.port, async () => {
  const r = await fetch(`http://127.0.0.1:${config.port}/auth/v1/signup`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: 'admin@ingage.test', password: 'Admin12345', data: { full_name: 'Test Admin' } }) });
  const j = await r.json();
  if (j.user) await db.collection('staff').insertOne({ _id: j.user.id, role: 'admin', created_at: new Date() });
  console.log(`InGage backend (in-memory MongoDB) → ${config.publicUrl}`);
  console.log('Test admin: admin@ingage.test / Admin12345   ·   allowed sites: ' + config.allowedOrigins.join(', '));
});
