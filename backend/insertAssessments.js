
const mongoose = require('mongoose');
require('dotenv').config();

const Assessment = require('./models/Assessment');

const assessments = [
  {
    name: 'Java',
    subject: 'Java',
    duration: 45,
    createdAt: new Date('2026-08-05T00:00:00.000Z')
  },
  {
    name: 'ReactJS',
    subject: 'ReactJS',
    duration: 40,
    createdAt: new Date('2026-09-01T00:00:00.000Z')
  },
  {
    name: 'MongoDB',
    subject: 'MongoDB',
    duration: 30,
    createdAt: new Date('2026-09-25T00:00:00.000Z')
  },
  {
    name: 'CSS',
    subject: 'CSS',
    duration: 25,
    createdAt: new Date('2026-10-15T00:00:00.000Z')
  },
  {
    name: 'SQL',
    subject: 'SQL',
    duration: 35,
    createdAt: new Date('2026-11-08T00:00:00.000Z')
  },
  {
    name: 'Angular',
    subject: 'Angular',
    duration: 30,
    createdAt: new Date('2026-12-19T00:00:00.000Z')
  }
];

async function insertAssessments() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log('MongoDB Connected!');

    const operations = assessments.map(item => ({
      updateOne: {
        filter: {
          name: item.name,
          subject: item.subject
        },
        update: {
          $setOnInsert: item
        },
        upsert: true
      }
    }));

    const result = await Assessment.collection.bulkWrite(operations);

    console.log('Assessment records processed!');
    console.log('New records inserted:', result.upsertedCount);
    console.log('Total assessments:', await Assessment.countDocuments());

  } catch (error) {
    console.log('Error:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('MongoDB Disconnected!');
  }
}

insertAssessments();
