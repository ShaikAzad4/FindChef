const mongoose = require('mongoose');
const fs = require('fs');
const Chef = require('./chef');

// 🔗 Replace this with your MongoDB connection string
const MONGO_URI = "mongodb+srv://azad_shaik:VQFKOcYn5r6bcpGy@genai.ljbqcju.mongodb.net/?appName=genai"; 

// Read JSON file
const data = JSON.parse(fs.readFileSync('E:/GENAI/backend/models/chefs_data_mongo_ready.json', 'utf-8'));

mongoose.connect(MONGO_URI)
  .then(async () => {
    console.log('✅ Connected to MongoDB');
    
    // Optional: clear previous data before inserting
    await Chef.deleteMany({});
    console.log('🧹 Old data cleared.');

    // Insert new data
    await Chef.insertMany(data);
    console.log(`🍳 Successfully inserted ${data.length} chef records!`);

    mongoose.connection.close();
  })
  .catch(err => {
    console.error('❌ Error inserting data:', err);
  });
