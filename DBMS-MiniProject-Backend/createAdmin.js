require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

const connectDB = require('./config/db');
const User = require('./models/User');

const createAdmin = async () => {
  try {
    await connectDB();

    const email = 'admin@bloodbank.com';
    const password = 'adminpassword';

    const existingAdmin = await User.findOne({ email });
    if (existingAdmin) {
      console.log('Admin already exists:', email);
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newAdmin = new User({
      id: uuidv4(),
      name: 'Master Admin',
      email: email,
      password: hashedPassword,
      role: 'admin',
      bloodGroup: 'O+',
      phone: '0000000000'
    });

    await newAdmin.save();
    console.log(`Admin account created successfully!`);
    console.log(`Email: ${email}`);
    console.log(`Password: ${password}`);

    process.exit(0);
  } catch (error) {
    console.error('Error creating admin:', error);
    process.exit(1);
  }
};

createAdmin();
