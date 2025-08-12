require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { MongoClient } = require('mongodb');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/todo-list-app';
const dbName = mongoURI.split('/').pop();

let db;

const taskRoutes = require('./routes/taskRoutes');

// Middleware to inject db into req
app.use((req, res, next) => {
  req.db = db;
  next();
});

// Routes
app.use('/api/tasks', taskRoutes);

app.get('/', (req, res) => {
  res.send('To-Do List API is running');
});

// Start server and connect to MongoDB
const PORT = process.env.PORT || 5000;
MongoClient.connect(mongoURI,{ useUnifiedTopology: true })
  .then((client) => {
    db = client.db(dbName);
    app.listen(PORT, () => {
      console.log('Connected to MongoDB');
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB:', err);
    process.exit(1);
  });
