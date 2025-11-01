const express = require('express');
const router = express.Router();
const Chef = require('../models/chef.js');

// POST - Create new chef
router.post('/', async (req, res) => {
  try {
    console.log('Received chef data:', req.body);
    
    const chefData = req.body;
    
    // Validate required fields
    const requiredFields = [
      'chefName', 'location', 'chargesPerHour', 'availability', 
      'experience', 'contact', 'city', 'state', 'gender'
    ];
    
    const missingFields = requiredFields.filter(field => !chefData[field]);
    
    if (missingFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Missing required fields: ${missingFields.join(', ')}`
      });
    }

    // Create new chef document
    const newChef = new Chef({
      chefName: chefData.chefName,
      location: chefData.location,
      chargesPerHour: chefData.chargesPerHour,
      availability: chefData.availability,
      dishes: chefData.dishes || [],
      experience: chefData.experience,
      reachoutTime: chefData.reachoutTime || '',
      subplace: chefData.subplace || '',
      contact: chefData.contact,
      city: chefData.city,
      state: chefData.state,
      subplaceOfCity: chefData.subplaceOfCity || '',
      gender: chefData.gender
    });
    
    // Save to MongoDB
    const savedChef = await newChef.save();
    console.log('Chef saved successfully:', savedChef._id);
    
    res.status(201).json({
      success: true,
      message: 'Chef information saved successfully!',
      data: savedChef,
      chefId: savedChef._id
    });
    
  } catch (error) {
    console.error('Error saving chef data:', error);
    
    // MongoDB validation error
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors
      });
    }
    
    // MongoDB duplicate key error
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Chef with this contact already exists'
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
});

// GET - Get all chefs
router.get('/', async (req, res) => {
  try {
    const chefs = await Chef.find().sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: chefs.length,
      data: chefs
    });
    
  } catch (error) {
    console.error('Error fetching chefs:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching chefs data',
      error: error.message
    });
  }
});


module.exports = router;