// backend/routes/feedbackRoutes.js
const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();

// Get all feedback
router.get('/', (req, res) => {
  fs.readFile(path.join(__dirname, '../data/feedback.json'), 'utf8', (err, data) => {
    if (err) {
      return res.status(500).send('Server error');
    }
    res.json(JSON.parse(data));
  });
});

// Post feedback
router.post('/', (req, res) => {
  const feedback = req.body;

  // Read existing data
  fs.readFile(path.join(__dirname, '../data/feedback.json'), 'utf8', (err, data) => {
    if (err) {
      return res.status(500).send('Server error');
    }

    const feedbackData = JSON.parse(data);
    feedbackData.push(feedback); // Add new feedback

    // Save updated data
    fs.writeFile(path.join(__dirname, '../data/feedback.json'), JSON.stringify(feedbackData), 'utf8', (err) => {
      if (err) {
        return res.status(500).send('Error saving feedback');
      }
      res.status(200).send('Feedback submitted successfully');
    });
  });
});

module.exports = router;
