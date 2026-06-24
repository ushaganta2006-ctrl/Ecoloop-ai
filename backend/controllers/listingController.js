const Listing = require('../models/Listing');

// @desc    Create new listing
// @route   POST /api/listings
// @access  Private
const createListing = async (req, res) => {
  try {
    const listingData = {
      ...req.body,
      userId: req.user._id
    };

    const listing = await Listing.create(listingData);

    res.status(201).json({
      success: true,
      data: listing.toJSON()
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: {
        code: 'LISTING_CREATE_FAILED',
        message: error.message
      }
    });
  }
};

// @desc    Get all listings
// @route   GET /api/listings
// @access  Private
const getAllListings = async (req, res) => {
  try {
    const { 
      category, 
      status, 
      page = 1, 
      limit = 10,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    // Build query
    const query = {};
    if (category) query.category = category;
    if (status) query.status = status;
    else query.status = 'active'; // Default to active listings

    // Calculate pagination
    const skip = (page - 1) * limit;
    const sort = { [sortBy]: sortOrder === 'asc' ? 1 : -1 };

    // Execute query
    const listings = await Listing.find(query)
      .sort(sort)
      .limit(parseInt(limit))
      .skip(skip)
      .populate('userId', 'name email rating');

    // Get total count
    const total = await Listing.countDocuments(query);

    res.json({
      success: true,
      data: listings.map(listing => listing.toJSON()),
      meta: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: {
        code: 'LISTINGS_FETCH_FAILED',
        message: error.message
      }
    });
  }
};

// @desc    Get listing by ID
// @route   GET /api/listings/:id
// @access  Private
const getListingById = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id)
      .populate('userId', 'name email rating location phone');

    if (!listing) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'LISTING_NOT_FOUND',
          message: 'Listing not found'
        }
      });
    }

    // Increment views
    listing.views += 1;
    await listing.save();

    res.json({
      success: true,
      data: listing.toJSON()
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: {
        code: 'LISTING_FETCH_FAILED',
        message: error.message
      }
    });
  }
};

// @desc    Delete listing
// @route   DELETE /api/listings/:id
// @access  Private
const deleteListing = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);

    if (!listing) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'LISTING_NOT_FOUND',
          message: 'Listing not found'
        }
      });
    }

    // Check if user owns the listing
    if (listing.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        error: {
          code: 'FORBIDDEN',
          message: 'Not authorized to delete this listing'
        }
      });
    }

    // Soft delete by updating status
    listing.status = 'deleted';
    await listing.save();

    res.json({
      success: true,
      data: {
        message: 'Listing deleted successfully'
      }
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: {
        code: 'LISTING_DELETE_FAILED',
        message: error.message
      }
    });
  }
};

module.exports = {
  createListing,
  getAllListings,
  getListingById,
  deleteListing
};

// Made with Bob
