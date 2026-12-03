const express = require('express');
const { body } = require('express-validator');
const { createContact, getContacts } = require('../controllers/contactController');
const validateRequest = require('../middleware/validateRequest');

const router = express.Router();

const contactValidation = [
  body('name').trim().notEmpty().withMessage('Full name is required'),
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email address is required')
    .isEmail()
    .withMessage('Please enter a valid email address')
    .normalizeEmail(),
  body('message').trim().notEmpty().withMessage('Message is required'),
];

router.route('/').get(getContacts).post(contactValidation, validateRequest, createContact);

module.exports = router;
