const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./utils/db');
const cookieParser = require('cookie-parser');
const authRoutes = require('./routes/auth');

dotenv.config();

const app = express();
// Allow credentials so refresh token cookie can be set from frontend
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';
app.use(cors({ origin: FRONTEND_URL, credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.get('/', (req, res) => res.send({ status: 'ok', time: new Date().toISOString() }));

app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 5000; // default to 5000

connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}).catch(err => {
  console.error('Failed to connect to DB', err);
  process.exit(1);
});
