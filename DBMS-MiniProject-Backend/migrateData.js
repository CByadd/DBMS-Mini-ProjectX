require('dotenv').config();
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

const connectDB = require('./config/db');

// Import models
const User = require('./models/User');
const Donor = require('./models/Donor');
const Patient = require('./models/Patient');
const BloodStock = require('./models/BloodStock');
const Donation = require('./models/Donation');
const BloodRequest = require('./models/BloodRequest');
const RequestLog = require('./models/RequestLog');

const readJsonFile = (filename) => {
  const filePath = path.join(__dirname, 'data', filename);
  if (fs.existsSync(filePath)) {
    try {
      const data = fs.readFileSync(filePath);
      // Handle utf-16le if present
      const decodedData = data.toString(data[0] === 255 && data[1] === 254 ? 'utf16le' : 'utf-8');
      return JSON.parse(decodedData);
    } catch (e) {
      console.warn(`Failed to parse ${filename}, defaulting to empty`);
      return null;
    }
  }
  return null;
};

const importData = async () => {
  try {
    await connectDB();

    console.log('Clearing existing data...');
    await User.deleteMany();
    await Donor.deleteMany();
    await Patient.deleteMany();
    await BloodStock.deleteMany();
    await Donation.deleteMany();
    await BloodRequest.deleteMany();
    await RequestLog.deleteMany();

    console.log('Importing Users...');
    const users = readJsonFile('users.json') || [];
    if (users.length > 0) await User.insertMany(users);

    console.log('Importing Donors...');
    const donors = readJsonFile('donors.json') || [];
    if (donors.length > 0) await Donor.insertMany(donors);

    console.log('Importing Patients...');
    const patients = readJsonFile('patients.json') || [];
    if (patients.length > 0) await Patient.insertMany(patients);

    console.log('Importing Blood Stock...');
    const bloodStockData = readJsonFile('blood_stock.json') || {};
    const bloodStockArray = Object.keys(bloodStockData).map(key => ({
      bloodGroup: key,
      units: bloodStockData[key]
    }));
    if (bloodStockArray.length > 0) await BloodStock.insertMany(bloodStockArray);

    console.log('Importing Donations...');
    const donations = readJsonFile('donations.json') || [];
    if (donations.length > 0) await Donation.insertMany(donations);

    console.log('Importing Blood Requests...');
    const bloodRequests = readJsonFile('blood_requests.json') || [];
    if (bloodRequests.length > 0) await BloodRequest.insertMany(bloodRequests);

    console.log('Importing Request Logs...');
    const requestLogs = readJsonFile('request_log.json') || [];
    if (requestLogs.length > 0) await RequestLog.insertMany(requestLogs);

    console.log('Data Imported Successfully');
    process.exit();
  } catch (error) {
    console.error('Error importing data:', error);
    process.exit(1);
  }
};

importData();
