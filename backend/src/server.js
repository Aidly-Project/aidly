const express = require('express');
const mongoose = require('mongoose');
const morgan = require('morgan');
const cors = require('cors');
const helmet = require('helmet');
// require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
require('dotenv').config()

const { swaggerUi, swaggerSpec } = require('./swagger');
const authRoutes = require('./routes/auth');
const profileRoutes = require('./routes/profile');
const chatRoutes = require('./routes/chat');
const symptomRoutes = require('./routes/symptoms');
const voiceRoutes = require('./routes/voice');
const healthRoutes = require('./routes/health');

const app = express();

app.use(helmet());
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));
app.use(cors({ 
  origin: ['http://localhost:8081', 'exp://192.168.1.100:8081'],
  credentials: true 
}));

app.get('/', (req, res) => res.json({ name: 'Aidly API', version: '1.0.0' }));
app.use('/api/auth', authRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/symptoms', symptomRoutes);
app.use('/api/voice', voiceRoutes);
app.use('/api/health', healthRoutes);
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

const PORT = process.env.PORT || 4000;
const MONGO_URI = 'mongodb+srv://gitoliremy:wHqbdJz8TLYJuVrs@cluster0.dh3ejws.mongodb.net/aidly'

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    
    app.listen(PORT, () => console.log(`Aidly API running on port ${PORT}`));
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });

module.exports = app;

