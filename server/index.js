import express from 'express';
import mongoose from 'mongoose';
import routes from './routes.js';

const app = express();
app.use(express.json());
app.use('/api/applications', routes);

// Express 5 forwards errors from async handlers here automatically.
app.use((err, req, res, next) => {
  if (err.name === 'ValidationError' || err.name === 'CastError') {
    return res.status(400).json({ message: err.message });
  }
  if (err.status < 500) return res.status(err.status).json({ message: err.message });
  console.error(err);
  res.status(500).json({ message: 'Something went wrong on the server' });
});

const { MONGO_URI, PORT = 5000 } = process.env;
await mongoose.connect(MONGO_URI);
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
