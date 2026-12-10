// MongoDB connection (Mongoose), indexes, and GridFS buckets for uploaded files.
import dns from 'node:dns';
import mongoose from 'mongoose';
import { ALL_MODELS } from '../models/index.js';

export const BUCKETS = ['resumes', 'course-media', 'receipts', 'form-files'];

// Atlas "mongodb+srv://" addresses need a DNS SRV lookup. Some PCs give Node a DNS server that refuses it
// (e.g. 127.0.0.1 from a VPN / DNS filter): then use DNS_SERVERS (default Cloudflare + Google) for lookups.
async function srvDns(uri) {
  const m = /^mongodb\+srv:\/\/(?:[^@/]*@)?([^/?]+)/.exec(uri);
  if (!m) return;
  try { await dns.promises.resolveSrv('_mongodb._tcp.' + m[1]); }
  catch {
    const servers = String(process.env.DNS_SERVERS || '1.1.1.1,8.8.8.8').split(',').map((x) => x.trim()).filter(Boolean);
    dns.setServers(servers);
    console.warn('DNS lookup for MongoDB failed with this computer\'s DNS; using ' + servers.join(', '));
  }
}

// returns { client, db, conn }: db is the native database (GridFS, tests), conn the Mongoose connection
export async function connect(uri, dbName) {
  if (mongoose.connection.readyState === 1) await mongoose.disconnect();
  await srvDns(uri);
  await mongoose.connect(uri, { dbName, autoIndex: false });
  await Promise.all(ALL_MODELS.map((m) => m.createIndexes()));
  const conn = mongoose.connection;
  return { client: { close: () => mongoose.disconnect() }, db: conn.db, conn };
}

export function bucket(name) {
  return new mongoose.mongo.GridFSBucket(mongoose.connection.db, { bucketName: 'files_' + name.replace(/-/g, '_') });
}
