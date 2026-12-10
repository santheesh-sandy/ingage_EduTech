// /health: the server and the database are up
import mongoose from 'mongoose';
import { asyncHandler as h } from '../utils/errors.js';

export const healthController = () => ({
  health: h(async (req, res) => { await mongoose.connection.db.command({ ping: 1 }); res.json({ ok: true }); }),
});
