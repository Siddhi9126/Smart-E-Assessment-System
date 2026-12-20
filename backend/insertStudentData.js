
const mongoose = require('mongoose');
require('dotenv').config();

const StudentData = require('./models/StudentData');

const students = [
    // Java
    { name: 'Siddhi Vikas Pawar', email: 'siddhi.pawar@gmail.com', assessmentName: 'Java', assessmentStatus: 'Completed' },
    { name: 'Rohan Suresh Kulkarni', email: 'rohankulkarni92@yahoo.com', assessmentName: 'Java', assessmentStatus: 'Completed' },
    { name: 'Pooja Anil Jadhav', email: 'pooja_jadhav@outlook.com', assessmentName: 'Java', assessmentStatus: 'Completed' },
    { name: 'Omkar Prakash Shinde', email: 'oshinde.omkar@gmail.com', assessmentName: 'Java', assessmentStatus: 'Completed' },
    { name: 'Neha Rajesh Gaikwad', email: 'neha.r.gaikwad@rediffmail.com', assessmentName: 'Java', assessmentStatus: 'Not Started' },
    { name: 'Tushar Dattatray Chavan', email: 'tushar.chavan07@gmail.com', assessmentName: 'Java', assessmentStatus: 'Completed' },
    { name: 'Anjali Sanjay Joshi', email: 'anjalijoshi@hotmail.com', assessmentName: 'Java', assessmentStatus: 'Not Started' },
    { name: 'Vaibhav Ramesh Salunkhe', email: 'vaibhav.salunkhe@yahoo.in', assessmentName: 'Java', assessmentStatus: 'Completed' },
    { name: 'Komal Dinesh Bhosale', email: 'komal_bhosale18@gmail.com', assessmentName: 'Java', assessmentStatus: 'Not Started' },
    { name: 'Akash Mohan Thakur', email: 'thakur.akash@outlook.com', assessmentName: 'Java', assessmentStatus: 'Completed' },

    // ReactJS
    { name: 'Shweta Ganesh Kale', email: 'shweta.kale@gmail.com', assessmentName: 'ReactJS', assessmentStatus: 'Completed' },
    { name: 'Pratik Vijay Mane', email: 'pratikmane2001@yahoo.com', assessmentName: 'ReactJS', assessmentStatus: 'Completed' },
    { name: 'Rutuja Nitin Nikam', email: 'rutuja_nikam@gmail.com', assessmentName: 'ReactJS', assessmentStatus: 'Completed' },
    { name: 'Yash Pramod Wagh', email: 'yash.wagh@outlook.com', assessmentName: 'ReactJS', assessmentStatus: 'Not Started' },
    { name: 'Madhuri Santosh Sawant', email: 'madhuri.s.sawant@gmail.com', assessmentName: 'ReactJS', assessmentStatus: 'Completed' },
    { name: 'Kunal Sachin Bhalerao', email: 'kunalbhalerao@rediffmail.com', assessmentName: 'ReactJS', assessmentStatus: 'Completed' },
    { name: 'Divya Mahesh Ghule', email: 'ghule.divya@gmail.com', assessmentName: 'ReactJS', assessmentStatus: 'Not Started' },
    { name: 'Nikhil Arun Kadam', email: 'nikhil.kadam85@yahoo.in', assessmentName: 'ReactJS', assessmentStatus: 'Completed' },
    { name: 'Sakshi Hemant Dhumal', email: 'sakshi_dhumal@hotmail.com', assessmentName: 'ReactJS', assessmentStatus: 'Not Started' },
    { name: 'Harsh Kishor Raut', email: 'harshraut@gmail.com', assessmentName: 'ReactJS', assessmentStatus: 'Completed' },

    // MongoDB
    { name: 'Ankita Yogesh Surve', email: 'ankita.surve@outlook.com', assessmentName: 'MongoDB', assessmentStatus: 'Completed' },
    { name: 'Sumit Balaji Lokhande', email: 'sumit.lokhande23@gmail.com', assessmentName: 'MongoDB', assessmentStatus: 'Completed' },
    { name: 'Kavita Shankar Tambe', email: 'kavita_tambe@yahoo.com', assessmentName: 'MongoDB', assessmentStatus: 'Completed' },
    { name: 'Aditya Milind Phadke', email: 'aditya.phadke@gmail.com', assessmentName: 'MongoDB', assessmentStatus: 'Completed' },
    { name: 'Bhakti Sunil Ingle', email: 'bhakti.ingle@rediffmail.com', assessmentName: 'MongoDB', assessmentStatus: 'Not Started' },
    { name: 'Swapnil Ashok Gawande', email: 'swapnilgawande@gmail.com', assessmentName: 'MongoDB', assessmentStatus: 'Completed' },
    { name: 'Mayuri Pravin Tidke', email: 'mayuri.tidke99@yahoo.in', assessmentName: 'MongoDB', assessmentStatus: 'Not Started' },
    { name: 'Abhishek Narendra Wankhede', email: 'wankhede.abhishek@outlook.com', assessmentName: 'MongoDB', assessmentStatus: 'Completed' },
    { name: 'Trupti Vilas Bhoyar', email: 'trupti_bhoyar@gmail.com', assessmentName: 'MongoDB', assessmentStatus: 'Completed' },
    { name: 'Rahul Gopal Meshram', email: 'rahul.meshram@hotmail.com', assessmentName: 'MongoDB', assessmentStatus: 'Not Started' },

    // CSS
    { name: 'Gauri Bhaskar Dongre', email: 'gauri.dongre@gmail.com', assessmentName: 'CSS', assessmentStatus: 'Completed' },
    { name: 'Mangesh Ravindra Ambade', email: 'mangeshambade44@yahoo.com', assessmentName: 'CSS', assessmentStatus: 'Completed' },
    { name: 'Pallavi Umesh Kharat', email: 'pallavi_kharat@outlook.com', assessmentName: 'CSS', assessmentStatus: 'Completed' },
    { name: 'Saurabh Devendra Zade', email: 'saurabh.zade@gmail.com', assessmentName: 'CSS', assessmentStatus: 'Completed' },
    { name: 'Shital Mukund Raut', email: 'shital.m.raut@rediffmail.com', assessmentName: 'CSS', assessmentStatus: 'Not Started' },
    { name: 'Chinmay Satish Deshpande', email: 'chinmaydeshpande@gmail.com', assessmentName: 'CSS', assessmentStatus: 'Completed' },
    { name: 'Vrushali Anand Hatwar', email: 'vrushali.hatwar21@yahoo.in', assessmentName: 'CSS', assessmentStatus: 'Not Started' },
    { name: 'Gaurav Prashant Bobde', email: 'bobde.gaurav@gmail.com', assessmentName: 'CSS', assessmentStatus: 'Completed' },
    { name: 'Pranjal Vinod Naik', email: 'pranjal_naik@hotmail.com', assessmentName: 'CSS', assessmentStatus: 'Completed' },
    { name: 'Tejas Dilip Borkar', email: 'tejas.borkar@outlook.com', assessmentName: 'CSS', assessmentStatus: 'Not Started' },

    // SQL
    { name: 'Ritika Manoj Wadibhasme', email: 'ritika.wadibhasme@gmail.com', assessmentName: 'SQL', assessmentStatus: 'Completed' },
    { name: 'Piyush Ajay Gedam', email: 'piyushgedam@yahoo.com', assessmentName: 'SQL', assessmentStatus: 'Completed' },
    { name: 'Nupur Rakesh Katole', email: 'nupur_katole08@gmail.com', assessmentName: 'SQL', assessmentStatus: 'Completed' },
    { name: 'Dhananjay Subhash Ukey', email: 'dhananjay.ukey@rediffmail.com', assessmentName: 'SQL', assessmentStatus: 'Completed' },
    { name: 'Samiksha Pandurang Moon', email: 'samiksha.moon@outlook.com', assessmentName: 'SQL', assessmentStatus: 'Not Started' },
    { name: 'Atharva Chandrakant Lanjewar', email: 'atharva.lanjewar@gmail.com', assessmentName: 'SQL', assessmentStatus: 'Completed' },
    { name: 'Isha Mangesh Pimpale', email: 'isha_pimpale@yahoo.in', assessmentName: 'SQL', assessmentStatus: 'Not Started' },
    { name: 'Shubham Ramdas Tiwari', email: 'shubham.tiwari96@gmail.com', assessmentName: 'SQL', assessmentStatus: 'Completed' },
    { name: 'Prachi Kamlakar Bhagat', email: 'prachibhagat@hotmail.com', assessmentName: 'SQL', assessmentStatus: 'Not Started' },
    { name: 'Sagar Vitthal Wanjari', email: 'sagar.wanjari@outlook.com', assessmentName: 'SQL', assessmentStatus: 'Completed' }
];

async function insertStudentData() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected!');

        // Ensure unique index is created
        await StudentData.init();

        const operations = students.map(student => ({
            updateOne: {
                filter: {
                    email: student.email.toLowerCase(),
                    assessmentName: student.assessmentName
                },
                update: {
                    $setOnInsert: {
                        ...student,
                        email: student.email.toLowerCase(),
                        recordType: 'historical',
                        createdAt: new Date()
                    }
                },
                upsert: true
            }
        }));

        const result = await StudentData.collection.bulkWrite(operations);

        console.log('Student records processed!');
        console.log('New records inserted:', result.upsertedCount);
        console.log('Total historical records:', await StudentData.countDocuments());

    } catch (error) {
        console.log('Error:', error.message);
    } finally {
        await mongoose.disconnect();
        console.log('MongoDB Disconnected!');
    }
}

insertStudentData();
