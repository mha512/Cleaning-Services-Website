const mongoose = require('mongoose');
const Quote = require('../models/Quote');

/**
 * @desc    Create a new quote request
 * @route   POST /api/quotes
 * @access  Public
 */
const createQuote = async (req, res, next) => {
  try {
    const { name, email, phone, service, address, location, message, source } = req.body;

    // If MongoDB is not connected in local preview without DB credentials,
    // return a clear 503 or handle gracefully if configured.
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message:
          'Database is not connected. Please configure MONGODB_URI in server/.env to store quote requests.',
      });
    }

    const quote = await Quote.create({
      name,
      email,
      phone,
      service: service || 'General Estimate',
      address: address || '',
      location: location || 'North America',
      message,
      source: source || 'hero-form',
    });

    res.status(201).json({
      success: true,
      message: 'Thank you! Your free quote request has been received. Our team will contact you shortly.',
      data: quote,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all quote requests (latest first)
 * @route   GET /api/quotes
 * @access  Public (Admin/Demo)
 */
const getQuotes = async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(200).json({
        success: true,
        count: 0,
        data: [],
        dbConnected: false,
      });
    }

    const quotes = await Quote.find().sort({ createdAt: -1 }).limit(50);
    res.status(200).json({
      success: true,
      count: quotes.length,
      data: quotes,
      dbConnected: true,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { createQuote, getQuotes };
