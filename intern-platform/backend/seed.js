const mongoose = require('mongoose');
const Admin = require('./models/Admin');
const Intern = require('./models/Intern');

const admins = [
  {
    name: "Admin",
    email: "admin@company.com",
    password: "Admin@123",
    role: "superadmin"
  }
];

const testInterns = [
  {
    name: "Test Intern",
    email: "test.intern@company.com",
    phone: "+91 9876543210",
    college: "Test University",
    department: "Engineering",
    role: "Software Engineer Intern",
    mentor: "Admin",
    startDate: new Date(),
    endDate: new Date(new Date().setMonth(new Date().getMonth() + 6)),
    status: "Active",
    tasksAssigned: 5,
    tasksCompleted: 2,
    performanceScore: 85,
    skills: ["JavaScript", "React", "Node.js"],
    notes: "Initial test data.",
    avatar: "#f97316"
  }
];

const seedDatabase = async () => {
  try {
    const adminCount = await Admin.countDocuments();
    const internCount = await Intern.countDocuments();

    if (adminCount > 0 && internCount > 0) {
      console.log(`📦 Database already has ${adminCount} admin(s) and ${internCount} intern(s) — skipping seed.`);
      return;
    }

    console.log('🌱 Seeding database with test data...');

    if (adminCount === 0) {
      await Admin.create(admins);
      console.log('   ✅ Admin user created (admin@company.com / Admin@123)');
    }

    if (internCount === 0) {
      await Intern.create(testInterns);
      console.log(`   ✅ 1 Test Intern created`);
    }

    console.log('🎉 Seed complete!');
  } catch (err) {
    console.error('❌ Seed error:', err.message);
  }
};

// Allow running directly: node seed.js
if (require.main === module) {
  require('dotenv').config();
  const connectDB = require('./config/db');
  connectDB().then(() => {
    seedDatabase().then(() => process.exit(0));
  });
}

module.exports = seedDatabase;
