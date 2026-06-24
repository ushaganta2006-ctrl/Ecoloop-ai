const express = require('express');
const {
  createListing,
  getAllListings,
  getListingById,
  deleteListing
} = require('../controllers/listingController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// All routes are protected
router.use(protect);

// @route   POST /api/listings
router.post('/', createListing);

// @route   GET /api/listings
router.get('/', getAllListings);

// @route   GET /api/listings/:id
router.get('/:id', getListingById);

// @route   DELETE /api/listings/:id
router.delete('/:id', deleteListing);

module.exports = router;

// Made with Bob
