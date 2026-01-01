const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/newyear2026';

mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB connected successfully'))
  .catch(err => console.error('MongoDB connection error:', err));

// Wish Schema
const wishSchema = new mongoose.Schema({
  uniqueId: {
    type: String,
    required: true,
    unique: true
  },
  recipientName: {
    type: String,
    required: true
  },
  senderName: {
    type: String,
    required: true
  },
  relation: {
    type: String,
    enum: ['friend', 'love', 'brother', 'sister', 'parents', 'family', 'colleague', 'bestfriend'],
    default: 'friend'
  },
  message: {
    type: String,
    default: ''
  },
  theme: {
    type: String,
    default: 'fireworks'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  viewCount: {
    type: Number,
    default: 0
  }
});

const Wish = mongoose.model('Wish', wishSchema);

// Generate unique ID
const generateUniqueId = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < 10; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

// Routes

// Create a new wish
app.post('/api/wishes', async (req, res) => {
  try {
    const { recipientName, senderName, relation, message, theme } = req.body;
    
    if (!recipientName || !senderName) {
      return res.status(400).json({ error: 'Recipient name and sender name are required' });
    }

    let uniqueId = generateUniqueId();
    
    // Ensure uniqueId is truly unique
    let existing = await Wish.findOne({ uniqueId });
    while (existing) {
      uniqueId = generateUniqueId();
      existing = await Wish.findOne({ uniqueId });
    }

    const wish = new Wish({
      uniqueId,
      recipientName,
      senderName,
      relation: relation || 'friend',
      message: message || '',
      theme: theme || 'fireworks'
    });

    await wish.save();

    res.status(201).json({
      success: true,
      uniqueId,
      message: 'Wish created successfully!'
    });
  } catch (error) {
    console.error('Error creating wish:', error);
    res.status(500).json({ error: 'Failed to create wish' });
  }
});

// Get a wish by uniqueId
app.get('/api/wishes/:uniqueId', async (req, res) => {
  try {
    const { uniqueId } = req.params;
    
    const wish = await Wish.findOne({ uniqueId });
    
    if (!wish) {
      return res.status(404).json({ error: 'Wish not found' });
    }

    // Increment view count
    wish.viewCount += 1;
    await wish.save();

    res.json({
      recipientName: wish.recipientName,
      senderName: wish.senderName,
      relation: wish.relation,
      message: wish.message,
      theme: wish.theme,
      viewCount: wish.viewCount,
      createdAt: wish.createdAt
    });
  } catch (error) {
    console.error('Error fetching wish:', error);
    res.status(500).json({ error: 'Failed to fetch wish' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running!' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
