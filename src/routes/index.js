const express = require('express');
const authRoutes = require('./authRoutes');

const router = express.Router();

router.get('/health', (req, res) => {
  res.status(200).json({ success: true, message: 'API is healthy', timestamp: new Date() });
});

router.use('/auth', authRoutes);

// Milestone 2+: listingRoutes, profileRoutes, compatibilityRoutes,
// interestRoutes, chatRoutes, notificationRoutes, adminRoutes will be
// mounted here, e.g.:
// router.use('/listings', listingRoutes);

module.exports = router;
