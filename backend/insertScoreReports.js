const mongoose = require('mongoose');
require('dotenv').config();

const User = require('./models/User');
const Submission = require('./models/Submission');

const results = [
  { name: 'Siddhi Vikas Pawar', email: 'siddhi.pawar@gmail.com', assessmentName: 'Java Test', subject: 'Java', score: 8, time: '10:12 AM' },
  { name: 'Rohan Suresh Kulkarni', email: 'rohankulkarni92@yahoo.com', assessmentName: 'Java Test', subject: 'Java', score: 6, time: '10:18 AM' },
  { name: 'Pooja Anil Jadhav', email: 'pooja_jadhav@outlook.com', assessmentName: 'Java Test', subject: 'Java', score: 9, time: '10:25 AM' },
  { name: 'Omkar Prakash Shinde', email: 'oshinde.omkar@gmail.com', assessmentName: 'Java Test', subject: 'Java', score: 5, time: '10:31 AM' },
  { name: 'Neha Rajesh Gaikwad', email: 'neha.r.gaikwad@rediffmail.com', assessmentName: 'Java Test', subject: 'Java', score: 7, time: '10:36 AM' },
  { name: 'Tushar Dattatray Chavan', email: 'tushar.chavan07@gmail.com', assessmentName: 'Java Test', subject: 'Java', score: 7, time: '10:40 AM' },
  { name: 'Anjali Sanjay Joshi', email: 'anjalijoshi@hotmail.com', assessmentName: 'Java Test', subject: 'Java', score: 8, time: '10:44 AM' },
  { name: 'Vaibhav Ramesh Salunkhe', email: 'vaibhav.salunkhe@yahoo.in', assessmentName: 'Java Test', subject: 'Java', score: 10, time: '10:47 AM' },
  { name: 'Komal Dinesh Bhosale', email: 'komal_bhosale18@gmail.com', assessmentName: 'Java Test', subject: 'Java', score: 6, time: '10:51 AM' },
  { name: 'Akash Mohan Thakur', email: 'thakur.akash@outlook.com', assessmentName: 'Java Test', subject: 'Java', score: 4, time: '10:55 AM' },

  { name: 'Shweta Ganesh Kale', email: 'shweta.kale@gmail.com', assessmentName: 'ReactJS Test', subject: 'ReactJS', score: 7, time: '11:20 AM' },
  { name: 'Pratik Vijay Mane', email: 'pratikmane2001@yahoo.com', assessmentName: 'ReactJS Test', subject: 'ReactJS', score: 9, time: '11:26 AM' },
  { name: 'Rutuja Nitin Nikam', email: 'rutuja_nikam@gmail.com', assessmentName: 'ReactJS Test', subject: 'ReactJS', score: 6, time: '11:33 AM' },
  { name: 'Yash Pramod Wagh', email: 'yash.wagh@outlook.com', assessmentName: 'ReactJS Test', subject: 'ReactJS', score: 5, time: '11:37 AM' },
  { name: 'Madhuri Santosh Sawant', email: 'madhuri.s.sawant@gmail.com', assessmentName: 'ReactJS Test', subject: 'ReactJS', score: 8, time: '11:41 AM' },
  { name: 'Kunal Sachin Bhalerao', email: 'kunalbhalerao@rediffmail.com', assessmentName: 'ReactJS Test', subject: 'ReactJS', score: 5, time: '11:49 AM' },
  { name: 'Divya Mahesh Ghule', email: 'ghule.divya@gmail.com', assessmentName: 'ReactJS Test', subject: 'ReactJS', score: 7, time: '11:52 AM' },
  { name: 'Nikhil Arun Kadam', email: 'nikhil.kadam85@yahoo.in', assessmentName: 'ReactJS Test', subject: 'ReactJS', score: 10, time: '11:55 AM' },
  { name: 'Sakshi Hemant Dhumal', email: 'sakshi_dhumal@hotmail.com', assessmentName: 'ReactJS Test', subject: 'ReactJS', score: 6, time: '12:00 PM' },
  { name: 'Harsh Kishor Raut', email: 'harshraut@gmail.com', assessmentName: 'ReactJS Test', subject: 'ReactJS', score: 7, time: '12:04 PM' },

  { name: 'Ankita Yogesh Surve', email: 'ankita.surve@outlook.com', assessmentName: 'MongoDB Test', subject: 'MongoDB', score: 8, time: '12:30 PM' },
  { name: 'Sumit Balaji Lokhande', email: 'sumit.lokhande23@gmail.com', assessmentName: 'MongoDB Test', subject: 'MongoDB', score: 6, time: '12:37 PM' },
  { name: 'Kavita Shankar Tambe', email: 'kavita_tambe@yahoo.com', assessmentName: 'MongoDB Test', subject: 'MongoDB', score: 9, time: '12:44 PM' },
  { name: 'Aditya Milind Phadke', email: 'aditya.phadke@gmail.com', assessmentName: 'MongoDB Test', subject: 'MongoDB', score: 7, time: '12:52 PM' },
  { name: 'Bhakti Sunil Ingle', email: 'bhakti.ingle@rediffmail.com', assessmentName: 'MongoDB Test', subject: 'MongoDB', score: 5, time: '12:57 PM' },
  { name: 'Swapnil Ashok Gawande', email: 'swapnilgawande@gmail.com', assessmentName: 'MongoDB Test', subject: 'MongoDB', score: 5, time: '1:01 PM' },
  { name: 'Mayuri Pravin Tidke', email: 'mayuri.tidke99@yahoo.in', assessmentName: 'MongoDB Test', subject: 'MongoDB', score: 7, time: '1:05 PM' },
  { name: 'Abhishek Narendra Wankhede', email: 'wankhede.abhishek@outlook.com', assessmentName: 'MongoDB Test', subject: 'MongoDB', score: 8, time: '1:09 PM' },
  { name: 'Trupti Vilas Bhoyar', email: 'trupti_bhoyar@gmail.com', assessmentName: 'MongoDB Test', subject: 'MongoDB', score: 10, time: '1:15 PM' },
  { name: 'Rahul Gopal Meshram', email: 'rahul.meshram@hotmail.com', assessmentName: 'MongoDB Test', subject: 'MongoDB', score: 6, time: '1:20 PM' },

  { name: 'Gauri Bhaskar Dongre', email: 'gauri.dongre@gmail.com', assessmentName: 'CSS Test', subject: 'CSS', score: 9, time: '2:10 PM' },
  { name: 'Mangesh Ravindra Ambade', email: 'mangeshambade44@yahoo.com', assessmentName: 'CSS Test', subject: 'CSS', score: 7, time: '2:17 PM' },
  { name: 'Pallavi Umesh Kharat', email: 'pallavi_kharat@outlook.com', assessmentName: 'CSS Test', subject: 'CSS', score: 6, time: '2:24 PM' },
  { name: 'Saurabh Devendra Zade', email: 'saurabh.zade@gmail.com', assessmentName: 'CSS Test', subject: 'CSS', score: 8, time: '2:33 PM' },
  { name: 'Shital Mukund Raut', email: 'shital.m.raut@rediffmail.com', assessmentName: 'CSS Test', subject: 'CSS', score: 5, time: '2:37 PM' },
  { name: 'Chinmay Satish Deshpande', email: 'chinmaydeshpande@gmail.com', assessmentName: 'CSS Test', subject: 'CSS', score: 4, time: '2:41 PM' },
  { name: 'Vrushali Anand Hatwar', email: 'vrushali.hatwar21@yahoo.in', assessmentName: 'CSS Test', subject: 'CSS', score: 7, time: '2:45 PM' },
  { name: 'Gaurav Prashant Bobde', email: 'bobde.gaurav@gmail.com', assessmentName: 'CSS Test', subject: 'CSS', score: 9, time: '2:48 PM' },
  { name: 'Pranjal Vinod Naik', email: 'pranjal_naik@hotmail.com', assessmentName: 'CSS Test', subject: 'CSS', score: 7, time: '2:56 PM' },
  { name: 'Tejas Dilip Borkar', email: 'tejas.borkar@outlook.com', assessmentName: 'CSS Test', subject: 'CSS', score: 6, time: '3:01 PM' },

  { name: 'Ritika Manoj Wadibhasme', email: 'ritika.wadibhasme@gmail.com', assessmentName: 'SQL Test', subject: 'SQL', score: 8, time: '3:30 PM' },
  { name: 'Piyush Ajay Gedam', email: 'piyushgedam@yahoo.com', assessmentName: 'SQL Test', subject: 'SQL', score: 6, time: '3:37 PM' },
  { name: 'Nupur Rakesh Katole', email: 'nupur_katole08@gmail.com', assessmentName: 'SQL Test', subject: 'SQL', score: 10, time: '3:45 PM' },
  { name: 'Dhananjay Subhash Ukey', email: 'dhananjay.ukey@rediffmail.com', assessmentName: 'SQL Test', subject: 'SQL', score: 7, time: '3:52 PM' },
  { name: 'Samiksha Pandurang Moon', email: 'samiksha.moon@outlook.com', assessmentName: 'SQL Test', subject: 'SQL', score: 9, time: '3:56 PM' },
  { name: 'Atharva Chandrakant Lanjewar', email: 'atharva.lanjewar@gmail.com', assessmentName: 'SQL Test', subject: 'SQL', score: 5, time: '4:01 PM' },
  { name: 'Isha Mangesh Pimpale', email: 'isha_pimpale@yahoo.in', assessmentName: 'SQL Test', subject: 'SQL', score: 7, time: '4:04 PM' },
  { name: 'Shubham Ramdas Tiwari', email: 'shubham.tiwari96@gmail.com', assessmentName: 'SQL Test', subject: 'SQL', score: 9, time: '4:08 PM' },
  { name: 'Prachi Kamlakar Bhagat', email: 'prachibhagat@hotmail.com', assessmentName: 'SQL Test', subject: 'SQL', score: 6, time: '4:12 PM' },
  { name: 'Sagar Vitthal Wanjari', email: 'sagar.wanjari@outlook.com', assessmentName: 'SQL Test', subject: 'SQL', score: 8, time: '4:16 PM' }
];

function parseSubmittedAt(time) {
  const [hoursText, minutesText, period] = time.split(/[: ]/);
  let hours = Number(hoursText);
  const minutes = Number(minutesText);

  if (period === 'PM' && hours !== 12) hours += 12;
  if (period === 'AM' && hours === 12) hours = 0;

  // All source result dates are 20 December 2026, India time (IST).
  return new Date(Date.UTC(2026, 11, 20, hours - 5, minutes - 30));
}

async function insertScoreReports() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI is missing from backend/.env');
    }

    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');

    const emails = results.map(r => r.email.toLowerCase());

    const users = await User.find({
      email: { $in: emails },
      role: 'student'
    }).select('_id name email').lean();

    const userMap = new Map(
      users.map(user => [user.email.toLowerCase(), user])
    );

    const missingEmails = [];
    const operations = [];

    for (const result of results) {
      const user = userMap.get(result.email.toLowerCase());

      if (!user) {
        missingEmails.push(result.email);
        continue;
      }

      const totalQuestions = 10;
      const percentage = (result.score / totalQuestions) * 100;

      operations.push({
        updateOne: {
          filter: {
            studentEmail: result.email.toLowerCase(),
            assessmentName: result.assessmentName
          },
          update: {
            $setOnInsert: {
              studentId: user._id,
              studentName: result.name,
              studentEmail: result.email.toLowerCase(),
              assessmentName: result.assessmentName,
              subject: result.subject,
              score: result.score,
              totalQuestions,
              percentage,
              status: 'Completed',
              submittedAt: parseSubmittedAt(result.time)
            }
          },
          upsert: true
        }
      });
    }

    if (operations.length > 0) {
      const output = await Submission.bulkWrite(operations, { ordered: false });

      console.log('Score report insertion finished');
      console.log('Users found:', users.length);
      console.log('Records checked:', results.length);
      console.log('New records inserted:', output.upsertedCount);
      console.log('Existing records kept:', output.matchedCount);
    }

    if (missingEmails.length > 0) {
      console.log('Users not found for these emails:');
      console.log(missingEmails);
    }

  } catch (error) {
    console.error('Error inserting score reports:', error);
  } finally {
    await mongoose.disconnect();
    console.log('MongoDB disconnected');
  }
}

insertScoreReports();