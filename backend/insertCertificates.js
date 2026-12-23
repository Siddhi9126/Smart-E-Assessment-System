
require('dotenv').config();
const mongoose = require('mongoose');
const Certificate = require('./models/Certificate');

const insertCertificates = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected Successfully');

        const data = [
            ['Sahil Vikas Pawar', 'Java Test', 'CERT001'],
            ['Suhana Sunil Phadatare', 'Java Test', 'CERT002'],
            ['Ritika Manoj Wadibhasme', 'SQL Test', 'CERT003'],
            ['Piyush Ajay Gedam', 'SQL Test', 'CERT004'],
            ['Nupur Rakesh Katole', 'SQL Test', 'CERT005'],
            ['Dhananjay Subhash Ukey', 'SQL Test', 'CERT006'],
            ['Samiksha Pandurang Moon', 'SQL Test', 'CERT007'],
            ['Atharva Chandrakant Lanjewar', 'SQL Test', 'CERT008'],
            ['Isha Mangesh Pimpale', 'SQL Test', 'CERT009'],
            ['Shubham Ramdas Tiwari', 'SQL Test', 'CERT010'],
            ['Prachi Kamlakar Bhagat', 'SQL Test', 'CERT011'],
            ['Sagar Vitthal Wanjari', 'SQL Test', 'CERT012'],
            ['Gauri Bhaskar Dongre', 'CSS Test', 'CERT013'],
            ['Mangesh Ravindra Ambade', 'CSS Test', 'CERT014'],
            ['Pallavi Umesh Kharat', 'CSS Test', 'CERT015'],
            ['Saurabh Devendra Zade', 'CSS Test', 'CERT016'],
            ['Shital Mukund Raut', 'CSS Test', 'CERT017'],
            ['Chinmay Satish Deshpande', 'CSS Test', 'CERT018'],
            ['Vrushali Anand Hatwar', 'CSS Test', 'CERT019'],
            ['Gaurav Prashant Bobde', 'CSS Test', 'CERT020'],
            ['Pranjal Vinod Naik', 'CSS Test', 'CERT021'],
            ['Tejas Dilip Borkar', 'CSS Test', 'CERT022'],
            ['Ankita Yogesh Surve', 'MongoDB Test', 'CERT023'],
            ['Sumit Balaji Lokhande', 'MongoDB Test', 'CERT024'],
            ['Kavita Shankar Tambe', 'MongoDB Test', 'CERT025'],
            ['Aditya Milind Phadke', 'MongoDB Test', 'CERT026'],
            ['Bhakti Sunil Ingle', 'MongoDB Test', 'CERT027'],
            ['Swapnil Ashok Gawande', 'MongoDB Test', 'CERT028'],
            ['Mayuri Pravin Tidke', 'MongoDB Test', 'CERT029'],
            ['Abhishek Narendra Wankhede', 'MongoDB Test', 'CERT030'],
            ['Trupti Vilas Bhoyar', 'MongoDB Test', 'CERT031'],
            ['Rahul Gopal Meshram', 'MongoDB Test', 'CERT032'],
            ['Shweta Ganesh Kale', 'ReactJS Test', 'CERT033'],
            ['Pratik Vijay Mane', 'ReactJS Test', 'CERT034'],
            ['Rutuja Nitin Nikam', 'ReactJS Test', 'CERT035'],
            ['Yash Pramod Wagh', 'ReactJS Test', 'CERT036'],
            ['Madhuri Santosh Sawant', 'ReactJS Test', 'CERT037'],
            ['Kunal Sachin Bhalerao', 'ReactJS Test', 'CERT038'],
            ['Divya Mahesh Ghule', 'ReactJS Test', 'CERT039'],
            ['Nikhil Arun Kadam', 'ReactJS Test', 'CERT040'],
            ['Sakshi Hemant Dhumal', 'ReactJS Test', 'CERT041'],
            ['Harsh Kishor Raut', 'ReactJS Test', 'CERT042'],
            ['Siddhi Vikas Pawar', 'Java Test', 'CERT043'],
            ['Rohan Suresh Kulkarni', 'Java Test', 'CERT044'],
            ['Pooja Anil Jadhav', 'Java Test', 'CERT045'],
            ['Omkar Prakash Shinde', 'Java Test', 'CERT046'],
            ['Neha Rajesh Gaikwad', 'Java Test', 'CERT047'],
            ['Tushar Dattatray Chavan', 'Java Test', 'CERT048'],
            ['Anjali Sanjay Joshi', 'Java Test', 'CERT049'],
            ['Vaibhav Ramesh Salunkhe', 'Java Test', 'CERT050'],
            ['Komal Dinesh Bhosale', 'Java Test', 'CERT051'],
            ['Akash Mohan Thakur', 'Java Test', 'CERT052']
        ];

        // Replace previous demo certificate records
        await Certificate.deleteMany({});

        const certificates = data.map(([name, assessmentName, certificateNo]) => ({
            name,
            assessmentName,
            certificateNo,
            issueDate: new Date('2026-12-20T00:00:00')
        }));

        await Certificate.insertMany(certificates);

        console.log(`${certificates.length} Certificates inserted successfully!`);

        const total = await Certificate.countDocuments();
        console.log('Total Certificates in MongoDB:', total);

    } catch (error) {
        console.error('Error:', error.message);
    } finally {
        await mongoose.connection.close();
        console.log('MongoDB Connection Closed');
    }
};

insertCertificates();
