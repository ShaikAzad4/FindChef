import React, { useState } from 'react';
import './ChefForm.css';

const ChefForm = () => {
  const [formData, setFormData] = useState({
    chefName: '',
    location: '',
    chargesPerHour: '',
    availability: '',
    dishes: '',
    experience: '',
    reachoutTime: '',
    subplace: '',
    contact: '',
    city: '',
    state: '',
    subplaceOfCity: '',
    gender: ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prevState => ({
        ...prevState,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.chefName.trim()) newErrors.chefName = 'Chef Name is required';
    if (!formData.location.trim()) newErrors.location = 'Location is required';
    if (!formData.chargesPerHour.trim()) newErrors.chargesPerHour = 'Charges Per Hour is required';
    if (!formData.availability.trim()) newErrors.availability = 'Availability is required';
    if (!formData.dishes.trim()) newErrors.dishes = 'Dishes are required';
    if (!formData.experience.trim()) newErrors.experience = 'Experience is required';
    if (!formData.contact.trim()) newErrors.contact = 'Contact information is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.state.trim()) newErrors.state = 'State is required';
    if (!formData.gender.trim()) newErrors.gender = 'Gender is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      // Format dishes as array
      const formattedData = {
        ...formData,
        dishes: formData.dishes.split(',').map(dish => dish.trim()).filter(dish => dish)
      };

      // Send data to your backend API
      const response = await fetch('http://localhost:5000/api/chefs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formattedData),
      });

      const result = await response.json()
      console.log(result)
      if (response.ok) {
        alert('Chef information submitted successfully!');
        // Reset form
        setFormData({
          chefName: '',
          location: '',
          chargesPerHour: '',
          availability: '',
          dishes: '',
          experience: '',
          reachoutTime: '',
          subplace: '',
          contact: '',
          city: '',
          state: '',
          subplaceOfCity: '',
          gender: ''
        });
      } else {
        throw new Error('Failed to submit form');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Error submitting form. Please try again.');
    }
  };

  return (
    <div className="chef-form-container">
      <div className="chef-form-wrapper">
        <h2 className="form-title">Chef Information Form</h2>
        <form onSubmit={handleSubmit} className="chef-form">
          
          {/* Chef Name */}
          <div className="form-section">
            <div className="section-header">
              <span className="section-title">Chef Name</span>
              <span className="required-star">*</span>
            </div>
            <div className="form-group">
              <input id='name'
                type="text"
                name="chefName"
                value={formData.chefName}
                onChange={handleChange}
                className={errors.chefName ? 'error' : ''}
                placeholder="Enter chef's full name"
              />
              {errors.chefName && <span className="error-message">{errors.chefName}</span>}
            </div>
          </div>

          {/* Location and Charges Per Hour */}
          <div className="form-row">
            <div className="form-section">
              <div className="section-header">
                <span className="section-title">Location</span>
                <span className="required-star">*</span>
              </div>
              <div className="form-group">
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className={errors.location ? 'error' : ''}
                  placeholder="e.g., Hyderabad, Telangana, India"
                />
                {errors.location && <span className="error-message">{errors.location}</span>}
              </div>
            </div>

            <div className="form-section">
              <div className="section-header">
                <span className="section-title">Charges Per Hour (₹)</span>
                <span className="required-star">*</span>
              </div>
              <div className="form-group">
                <input
                  type="text"
                  name="chargesPerHour"
                  value={formData.chargesPerHour}
                  onChange={handleChange}
                  className={errors.chargesPerHour ? 'error' : ''}
                  placeholder="e.g., 2267 rupees"
                />
                {errors.chargesPerHour && <span className="error-message">{errors.chargesPerHour}</span>}
              </div>
            </div>
          </div>

          {/* Availability */}
          <div className="form-section">
            <div className="section-header">
              <span className="section-title">Availability</span>
              <span className="required-star">*</span>
            </div>
            <div className="form-group">
              <input
                type="text"
                name="availability"
                value={formData.availability}
                onChange={handleChange}
                className={errors.availability ? 'error' : ''}
                placeholder="e.g., Mon-Fri 09:00-17:00"
              />
              {errors.availability && <span className="error-message">{errors.availability}</span>}
            </div>
          </div>

          {/* Dishes */}
          <div className="form-section">
            <div className="section-header">
              <span className="section-title">Dishes (comma separated)</span>
              <span className="required-star">*</span>
            </div>
            <div className="form-group">
              <textarea
                name="dishes"
                value={formData.dishes}
                onChange={handleChange}
                className={errors.dishes ? 'error' : ''}
                placeholder="e.g., Hyderabadi Biryani, Pulao, Butter Chicken, Vada, Samosa"
                rows="3"
              />
              {errors.dishes && <span className="error-message">{errors.dishes}</span>}
            </div>
          </div>

          <div className="section-divider"></div>

          {/* Experience and Reachout Time */}
          <div className="form-row">
            <div className="form-section">
              <div className="section-header">
                <span className="section-title">Experience (Years)</span>
                <span className="required-star">*</span>
              </div>
              <div className="form-group">
                <input
                  type="text"
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  className={errors.experience ? 'error' : ''}
                  placeholder="e.g., 26 years"
                />
                {errors.experience && <span className="error-message">{errors.experience}</span>}
              </div>
            </div>

            <div className="form-section">
              <div className="section-header">
                <span className="section-title">Reachout Time</span>
              </div>
              <div className="form-group">
                <input
                  type="text"
                  name="reachoutTime"
                  value={formData.reachoutTime}
                  onChange={handleChange}
                  placeholder="e.g., 7.7 minutes per km"
                />
              </div>
            </div>
          </div>

          {/* Subplace and Contact */}
          <div className="form-row">
            <div className="form-section">
              <div className="section-header">
                <span className="section-title">Subplace</span>
              </div>
              <div className="form-group">
                <input
                  type="text"
                  name="subplace"
                  value={formData.subplace}
                  onChange={handleChange}
                  placeholder="e.g., Banjara Hills"
                />
              </div>
            </div>

            <div className="form-section">
              <div className="section-header">
                <span className="section-title">Contact Information</span>
                <span className="required-star">*</span>
              </div>
              <div className="form-group">
                <input
                  type="text"
                  name="contact"
                  value={formData.contact}
                  onChange={handleChange}
                  className={errors.contact ? 'error' : ''}
                  placeholder="e.g., 8606681458 | karthik.varma@chefmail.com"
                />
                {errors.contact && <span className="error-message">{errors.contact}</span>}
              </div>
            </div>
          </div>

          {/* City and State */}
          <div className="form-row">
            <div className="form-section">
              <div className="section-header">
                <span className="section-title">City</span>
                <span className="required-star">*</span>
              </div>
              <div className="form-group">
                <input style={{
                  color: 'black',
                  backgroundColor: 'black',
                  opacity: 1, // ensures it's not faded
                  fontWeight: '500', // makes text solid
                  WebkitTextFillColor: 'black',
                }}
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className={errors.city ? 'error' : ''}
                  placeholder="e.g., Hyderabad"
                />
                {errors.city && <span className="error-message">{errors.city}</span>}
              </div>
            </div>

            <div className="form-section">
              <div className="section-header">
                <span className="section-title">State</span>
                <span className="required-star">*</span>
              </div>
              <div className="form-group">
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  className={errors.state ? 'error' : ''}
                  placeholder="e.g., Telangana"
                />
                {errors.state && <span className="error-message">{errors.state}</span>}
              </div>
            </div>
          </div>

          {/* Subplace of City and Gender */}
          <div className="form-row">
            <div className="form-section">
              <div className="section-header">
                <span className="section-title">Subplace of City</span>
              </div>
              <div className="form-group">
                <input
                  type="text"
                  name="subplaceOfCity"
                  value={formData.subplaceOfCity}
                  onChange={handleChange}
                  placeholder="e.g., Madhapur"
                />
              </div>
            </div>

            <div className="form-section">
              <div className="section-header">
                <span className="section-title">Gender</span>
                <span className="required-star">*</span>
              </div>
              <div className="form-group">
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className={errors.gender ? 'error' : ''}
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
                {errors.gender && <span className="error-message">{errors.gender}</span>}
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="submit-btn">
              Submit Chef Information
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ChefForm;