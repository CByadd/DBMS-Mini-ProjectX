const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');

const User = require('../models/User');
const Donor = require('../models/Donor');
const Patient = require('../models/Patient');

exports.register = async (req, res) => {
  try {
    const { name, email, password, role, bloodGroup, phone } = req.body;

    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const userId = uuidv4();
    
    const newUser = new User({
      id: userId,
      name,
      email,
      password: hashedPassword,
      role, // 'donor', 'patient', 'admin'
      bloodGroup,
      phone
    });

    await newUser.save();

    // If donor, create donor record
    if (role === 'donor') {
      const newDonor = new Donor({
        id: uuidv4(),
        userId: userId,
        name,
        bloodGroup,
        lastDonation: null,
        status: 'eligible'
      });
      await newDonor.save();
    }

    // If patient, create patient record
    if (role === 'patient') {
      const newPatient = new Patient({
        id: uuidv4(),
        userId: userId,
        name,
        bloodGroup,
        phone
      });
      await newPatient.save();
    }

    const token = jwt.sign(
      { id: newUser.id, role: newUser.role },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.status(201).json({
      token,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        bloodGroup: newUser.bloodGroup
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        bloodGroup: user.bloodGroup
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getMe = async (req, res) => {
  try {
    const user = await User.findOne({ id: req.user.id });
    if (!user) return res.status(404).json({ message: 'User not found' });
    
    // Convert to object and delete password
    const userObj = user.toObject();
    delete userObj.password;
    
    res.json(userObj);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
