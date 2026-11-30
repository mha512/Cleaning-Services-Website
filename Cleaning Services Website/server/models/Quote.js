const mongoose = require('mongoose');

const quoteSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email address'],
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      maxlength: [30, 'Phone number cannot exceed 30 characters'],
    },
    service: {
      type: String,
      enum: [
        'Residential Cleaning',
        'Commercial Cleaning',
        'Window Cleaning',
        'Gutter Cleaning',
        'Pressure Washing',
        'General Estimate',
      ],
      default: 'General Estimate',
    },
    address: {
      type: String,
      trim: true,
      maxlength: [250, 'Address cannot exceed 250 characters'],
      default: '',
    },
    location: {
      type: String,
      trim: true,
      default: 'North America',
    },
    message: {
      type: String,
      required: [true, 'Project details or message is required'],
      trim: true,
      maxlength: [2000, 'Message cannot exceed 2000 characters'],
    },
    source: {
      type: String,
      enum: ['hero-form', 'contact-page', 'service-modal'],
      default: 'hero-form',
    },
    status: {
      type: String,
      enum: ['pending', 'reviewed', 'scheduled', 'completed'],
      default: 'pending',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Quote', quoteSchema);
