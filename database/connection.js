const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.DATABASE)
  .then(() => console.log('✅ Database connected successfully'))
  .catch((err) => console.error('❌ Database connection failed:', err.message));
