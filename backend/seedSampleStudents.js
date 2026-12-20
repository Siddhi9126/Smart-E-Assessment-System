
const mongoose = require('mongoose');
require('dotenv').config();

const SampleStudent = require('./models/SampleStudent');

const students = [
    { name: 'Aarav Sharma', email: 'demo.aarav01@example.com', mobile: '9000000001' },
    { name: 'Ananya Patil', email: 'demo.ananya02@example.com', mobile: '9000000002' },
    { name: 'Rohan Deshmukh', email: 'demo.rohan03@example.com', mobile: '9000000003' },
    { name: 'Sneha Kulkarni', email: 'demo.sneha04@example.com', mobile: '9000000004' },
    { name: 'Aditya Joshi', email: 'demo.aditya05@example.com', mobile: '9000000005' },
    { name: 'Priya More', email: 'demo.priya06@example.com', mobile: '9000000006' },
    { name: 'Rahul Pawar', email: 'demo.rahul07@example.com', mobile: '9000000007' },
    { name: 'Isha Shinde', email: 'demo.isha08@example.com', mobile: '9000000008' },
    { name: 'Omkar Jadhav', email: 'demo.omkar09@example.com', mobile: '9000000009' },
    { name: 'Pooja Gaikwad', email: 'demo.pooja10@example.com', mobile: '9000000010' },
    { name: 'Karan Singh', email: 'demo.karan11@example.com', mobile: '9000000011' },
    { name: 'Neha Verma', email: 'demo.neha12@example.com', mobile: '9000000012' },
    { name: 'Sahil Gupta', email: 'demo.sahil13@example.com', mobile: '9000000013' },
    { name: 'Riya Chavan', email: 'demo.riya14@example.com', mobile: '9000000014' },
    { name: 'Akash Pawar', email: 'demo.akash15@example.com', mobile: '9000000015' },
    { name: 'Tanvi Patil', email: 'demo.tanvi16@example.com', mobile: '9000000016' },
    { name: 'Nikhil More', email: 'demo.nikhil17@example.com', mobile: '9000000017' },
    { name: 'Sakshi Joshi', email: 'demo.sakshi18@example.com', mobile: '9000000018' },
    { name: 'Yash Kulkarni', email: 'demo.yash19@example.com', mobile: '9000000019' },
    { name: 'Aditi Deshmukh', email: 'demo.aditi20@example.com', mobile: '9000000020' },
    { name: 'Vedant Shinde', email: 'demo.vedant21@example.com', mobile: '9000000021' },
    { name: 'Mrunal Jadhav', email: 'demo.mrunal22@example.com', mobile: '9000000022' },
    { name: 'Atharva Gaikwad', email: 'demo.atharva23@example.com', mobile: '9000000023' },
    { name: 'Kavya Sharma', email: 'demo.kavya24@example.com', mobile: '9000000024' },
    { name: 'Siddhant Patil', email: 'demo.siddhant25@example.com', mobile: '9000000025' },
    { name: 'Manasi Pawar', email: 'demo.manasi26@example.com', mobile: '9000000026' },
    { name: 'Harsh Verma', email: 'demo.harsh27@example.com', mobile: '9000000027' },
    { name: 'Gauri More', email: 'demo.gauri28@example.com', mobile: '9000000028' },
    { name: 'Pranav Joshi', email: 'demo.pranav29@example.com', mobile: '9000000029' },
    { name: 'Sayali Chavan', email: 'demo.sayali30@example.com', mobile: '9000000030' },
    { name: 'Vivek Gupta', email: 'demo.vivek31@example.com', mobile: '9000000031' },
    { name: 'Mitali Kulkarni', email: 'demo.mitali32@example.com', mobile: '9000000032' },
    { name: 'Shreyas Pawar', email: 'demo.shreyas33@example.com', mobile: '9000000033' },
    { name: 'Aishwarya Shinde', email: 'demo.aishwarya34@example.com', mobile: '9000000034' },
    { name: 'Saurabh Jadhav', email: 'demo.saurabh35@example.com', mobile: '9000000035' },
    { name: 'Nikita Gaikwad', email: 'demo.nikita36@example.com', mobile: '9000000036' },
    { name: 'Abhishek Sharma', email: 'demo.abhishek37@example.com', mobile: '9000000037' },
    { name: 'Komal Patil', email: 'demo.komal38@example.com', mobile: '9000000038' },
    { name: 'Tejas More', email: 'demo.tejas39@example.com', mobile: '9000000039' },
    { name: 'Pallavi Deshmukh', email: 'demo.pallavi40@example.com', mobile: '9000000040' },
    { name: 'Ruturaj Joshi', email: 'demo.ruturaj41@example.com', mobile: '9000000041' },
    { name: 'Shruti Pawar', email: 'demo.shruti42@example.com', mobile: '9000000042' },
    { name: 'Amit Kulkarni', email: 'demo.amit43@example.com', mobile: '9000000043' },
    { name: 'Bhakti Shinde', email: 'demo.bhakti44@example.com', mobile: '9000000044' },
    { name: 'Parth Jadhav', email: 'demo.parth45@example.com', mobile: '9000000045' },
    { name: 'Rutuja Gaikwad', email: 'demo.rutuja46@example.com', mobile: '9000000046' },
    { name: 'Nilesh Patil', email: 'demo.nilesh47@example.com', mobile: '9000000047' },
    { name: 'Divya Sharma', email: 'demo.divya48@example.com', mobile: '9000000048' },
    { name: 'Sanket More', email: 'demo.sanket49@example.com', mobile: '9000000049' },
    { name: 'Vaishnavi Pawar', email: 'demo.vaishnavi50@example.com', mobile: '9000000050' }
];

async function seedStudents() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        // Safe to rerun: avoids inserting duplicate demo records.
        const operations = students.map(student => ({
            updateOne: {
                filter: { email: student.email },
                update: {
                    $setOnInsert: {
                        ...student,
                        recordType: 'demo'
                    }
                },
                upsert: true
            }
        }));

        await SampleStudent.bulkWrite(operations);

        console.log('50 demo records are ready.');
    } catch (error) {
        console.error('Error:', error.message);
    } finally {
        await mongoose.disconnect();
    }
}

seedStudents();
