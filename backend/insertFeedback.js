
require('dotenv').config();
const mongoose = require('mongoose');
const Feedback = require('./models/Feedback');

const insertFeedback = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected Successfully');

        const data = [
            ['Sahil Vikas Pawar', 'Java Test', 5, 'Excellent assessment experience.'],
            ['Suhana Sunil Phadatare', 'Java Test', 4, 'Good questions and user-friendly interface.'],
            ['Ritika Manoj Wadibhasme', 'SQL Test', 5, 'Very useful assessment.'],
            ['Piyush Ajay Gedam', 'SQL Test', 4, 'Questions were clear and helpful.'],
            ['Nupur Rakesh Katole', 'SQL Test', 5, 'Excellent learning experience.'],
            ['Dhananjay Subhash Ukey', 'SQL Test', 4, 'Good assessment.'],
            ['Samiksha Pandurang Moon', 'SQL Test', 5, 'Easy to understand questions.'],
            ['Atharva Chandrakant Lanjewar', 'SQL Test', 4, 'Nice experience.'],
            ['Isha Mangesh Pimpale', 'SQL Test', 5, 'Very informative test.'],
            ['Shubham Ramdas Tiwari', 'SQL Test', 4, 'Good platform and questions.'],
            ['Prachi Kamlakar Bhagat', 'SQL Test', 5, 'Excellent assessment.'],
            ['Sagar Vitthal Wanjari', 'SQL Test', 4, 'Helpful for practice.'],
            ['Gauri Bhaskar Dongre', 'CSS Test', 5, 'Great experience.'],
            ['Mangesh Ravindra Ambade', 'CSS Test', 4, 'Good questions.'],
            ['Pallavi Umesh Kharat', 'CSS Test', 5, 'Very useful test.'],
            ['Saurabh Devendra Zade', 'CSS Test', 4, 'Nice interface.'],
            ['Shital Mukund Raut', 'CSS Test', 5, 'Excellent platform.'],
            ['Chinmay Satish Deshpande', 'CSS Test', 4, 'Good learning experience.'],
            ['Vrushali Anand Hatwar', 'CSS Test', 5, 'Clear and helpful questions.'],
            ['Gaurav Prashant Bobde', 'CSS Test', 4, 'Very good assessment.'],
            ['Pranjal Vinod Naik', 'CSS Test', 5, 'Enjoyed the assessment.'],
            ['Tejas Dilip Borkar', 'CSS Test', 4, 'Good experience.'],
            ['Ankita Yogesh Surve', 'MongoDB Test', 5, 'Excellent database assessment.'],
            ['Sumit Balaji Lokhande', 'MongoDB Test', 4, 'Helpful questions.'],
            ['Kavita Shankar Tambe', 'MongoDB Test', 5, 'Very informative.'],
            ['Aditya Milind Phadke', 'MongoDB Test', 4, 'Good assessment.'],
            ['Bhakti Sunil Ingle', 'MongoDB Test', 5, 'Great learning experience.'],
            ['Swapnil Ashok Gawande', 'MongoDB Test', 4, 'Nice platform.'],
            ['Mayuri Pravin Tidke', 'MongoDB Test', 5, 'Excellent questions.'],
            ['Abhishek Narendra Wankhede', 'MongoDB Test', 4, 'Good experience.'],
            ['Trupti Vilas Bhoyar', 'MongoDB Test', 5, 'Very useful assessment.'],
            ['Rahul Gopal Meshram', 'MongoDB Test', 4, 'Clear questions.'],
            ['Shweta Ganesh Kale', 'ReactJS Test', 5, 'Excellent ReactJS assessment.'],
            ['Pratik Vijay Mane', 'ReactJS Test', 4, 'Good questions.'],
            ['Rutuja Nitin Nikam', 'ReactJS Test', 5, 'Very helpful test.'],
            ['Yash Pramod Wagh', 'ReactJS Test', 4, 'Nice experience.'],
            ['Madhuri Santosh Sawant', 'ReactJS Test', 5, 'Excellent platform.'],
            ['Kunal Sachin Bhalerao', 'ReactJS Test', 4, 'Good learning experience.'],
            ['Divya Mahesh Ghule', 'ReactJS Test', 5, 'Clear and useful questions.'],
            ['Nikhil Arun Kadam', 'ReactJS Test', 4, 'Good assessment.'],
            ['Sakshi Hemant Dhumal', 'ReactJS Test', 5, 'Very informative test.'],
            ['Harsh Kishor Raut', 'ReactJS Test', 4, 'Enjoyed the assessment.'],
            ['Siddhi Vikas Pawar', 'Java Test', 5, 'Excellent assessment experience.'],
            ['Rohan Suresh Kulkarni', 'Java Test', 4, 'Good questions.'],
            ['Pooja Anil Jadhav', 'Java Test', 5, 'Very useful assessment.'],
            ['Omkar Prakash Shinde', 'Java Test', 4, 'Nice experience.'],
            ['Neha Rajesh Gaikwad', 'Java Test', 5, 'Excellent platform.'],
            ['Tushar Dattatray Chavan', 'Java Test', 4, 'Helpful for practice.'],
            ['Anjali Sanjay Joshi', 'Java Test', 5, 'Good assessment.'],
            ['Vaibhav Ramesh Salunkhe', 'Java Test', 4, 'Clear questions.'],
            ['Komal Dinesh Bhosale', 'Java Test', 5, 'Great learning experience.'],
            ['Akash Mohan Thakur', 'Java Test', 4, 'Very good test.']
        ];

        await Feedback.deleteMany({});

        const feedbacks = data.map(([name, assessmentName, rating, comments]) => ({
            name,
            assessmentName,
            rating,
            comments
        }));

        await Feedback.insertMany(feedbacks);

        console.log(`${feedbacks.length} Feedback records inserted successfully!`);
        console.log('Total Feedback:', await Feedback.countDocuments());

    } catch (error) {
        console.error('Error:', error.message);
    } finally {
        await mongoose.connection.close();
        console.log('MongoDB Connection Closed');
    }
};

insertFeedback();
