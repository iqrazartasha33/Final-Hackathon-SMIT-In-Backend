const mongoose = require('mongoose');

const portfolioSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  skills: {
    type: [String], 
    required: true
  },
  projects: {
    type: [
      {
        title: { type: String, required: true },
        description: { type: String },
        link: { type: String } 
      }
    ],
    default: []
  },
  githubLink: {
    type: String,
    required: true,
    lowercase: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Portfolio', portfolioSchema); 
