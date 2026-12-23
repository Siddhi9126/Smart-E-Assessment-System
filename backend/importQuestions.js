
const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config();

const Question = require('./models/Question');

// Backup JSON file location
const backupPath = path.join(
    process.env.USERPROFILE,
    'OneDrive',
    'Desktop',
    'Smart-E-Assessment-Questions-Backup.json'
);

const questions = require(backupPath);

async function importQuestions() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected Successfully!');

        let inserted = 0;
        let skipped = 0;

        for (const question of questions) {
            const existing = await Question.findOne({
                assessmentName: question.assessmentName,
                subject: question.subject,
                question: question.question
            });

            if (existing) {
                skipped++;
                continue;
            }

            await Question.create(question);
            inserted++;
        }

        console.log('Import Completed!');
        console.log('Total Questions in Backup:', questions.length);
        console.log('New Questions Imported:', inserted);
        console.log('Duplicate Questions Skipped:', skipped);

    } catch (error) {
        console.log('Import Error:', error.message);
    } finally {
        await mongoose.disconnect();
    }
}

importQuestions();
