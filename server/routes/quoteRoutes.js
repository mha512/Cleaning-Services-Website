const express = require('express');
const { body } = require('express-validator');
const { createQuote, getQuotes } = require('../controllers/quoteController');
const validateRequest = require('../middleware/validateRequest');

const router = express.Router();

const quoteValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Full name is required')
    .isLength({ max: 100 })
    .withMessage('Name cannot exceed 100 characters'),
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email address is required')
    .isEmail()
    .withMessage('Please enter a valid email address')
    .normalizeEmail(),
  body('phone')
    .trim()
    .notEmpty()
    .withMessage('Phone number is required')
    .isLength({ min: 7, max: 30 })
    .withMessage('Please enter a valid phone number'),
  body('message')
    .trim()
    .notEmpty()
    .withMessage('Please describe your cleaning needs')
    .isLength({ max: 2000 })
    .withMessage('Message cannot exceed 2000 characters'),
];

router.route('/').get(getQuotes).post(quoteValidation, validateRequest, createQuote);

module.exports = router;
