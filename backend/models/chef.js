const mongoose = require('mongoose');

const chefSchema = new mongoose.Schema({
  chefName: {
    type: String,
    required: [true, 'Chef name is required']
  },
  location: { 
    type: String, 
    required: [true, 'Location is required'] 
  },
  chargesPerHour: { 
    type: String, 
    required: [true, 'Charges per hour is required'] 
  },
  availability: { 
    type: String, 
    required: [true, 'Availability is required'] 
  },
  dishes: [{ 
    type: String 
  }],
  experience: { 
    type: String, 
    required: [true, 'Experience is required'] 
  },
  reachoutTime: { 
    type: String,
    default: '' 
  },
  subplace: { 
    type: String,
    default: '' 
  },
  contact: { 
    type: String, 
    required: [true, 'Contact information is required'] 
  },
  city: { 
    type: String, 
    required: [true, 'City is required'] 
  },
  state: { 
    type: String, 
    required: [true, 'State is required'] 
  },
  subplaceOfCity: { 
    type: String,
    default: '' 
  },
  gender: { 
    type: String, 
    required: [true, 'Gender is required'],
    enum: ['Male', 'Female', 'Other']
  }
}, {
  timestamps: true // Adds createdAt and updatedAt automatically
});

// Create index for better query performance
chefSchema.index({ chefName: 1 });
chefSchema.index({ city: 1, state: 1 });

module.exports = mongoose.model('Chef', chefSchema);