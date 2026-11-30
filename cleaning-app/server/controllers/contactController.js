const mongoose = require('mongoose');
const Contact = require('../models/Contact');

/**
 * @desc    Submit a general contact message
 * @route   POST /api/contacts
 * @access  Public
 */
const createContact = async (req, res, next) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message:
          'Database is not connected. Please configure MONGODB_URI in server/.env to store contact inquiries.',
      });
    }

    const contact = await Contact.create({
      name,
      email,
      phone: phone || '',
      subject: subject || 'General Inquiry',
      message,
    });

    res.status(201).json({
      success: true,
      message: 'Your message has been sent successfully. We will respond within 1 business day.',
      data: contact,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all contact messages
 * @route   GET /api/contacts
 * @access  Public (Admin/Demo)
 */
const getContacts = async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(200).json({
        success: true,
        count: 0,
        data: [],
        dbConnected: false,
      });
    }

    const contacts = await Contact.find().sort({ createdAt: -1 }).limit(50);
    res.status(200).json({
      success: true,
      count: contacts.length,
      data: contacts,
      dbConnected: true,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { createContact, getContacts };
