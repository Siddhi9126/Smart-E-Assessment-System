
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User');

const users = [
  { name: 'Siddhi Vikas Pawar', email: 'siddhi.pawar@gmail.com', mobile: '9823014567', password: 'Siddhi@1001', date: '2026-08-10' },
  { name: 'Rohan Suresh Kulkarni', email: 'rohankulkarni92@yahoo.com', mobile: '9765231804', password: 'Rohan#2002', date: '2026-08-10' },
  { name: 'Pooja Anil Jadhav', email: 'pooja_jadhav@outlook.com', mobile: '8087345621', password: 'Pooja@3003', date: '2026-08-10' },
  { name: 'Omkar Prakash Shinde', email: 'oshinde.omkar@gmail.com', mobile: '9921786403', password: 'Omkar#4004', date: '2026-08-10' },
  { name: 'Neha Rajesh Gaikwad', email: 'neha.r.gaikwad@rediffmail.com', mobile: '7798456120', password: 'Neha@5005!', date: '2026-08-10' },
  { name: 'Tushar Dattatray Chavan', email: 'tushar.chavan07@gmail.com', mobile: '9657123480', password: 'Tushar#6006', date: '2026-08-10' },
  { name: 'Anjali Sanjay Joshi', email: 'anjalijoshi@hotmail.com', mobile: '8806749251', password: 'Anjali@7007', date: '2026-08-10' },
  { name: 'Vaibhav Ramesh Salunkhe', email: 'vaibhav.salunkhe@yahoo.in', mobile: '9370582146', password: 'Vaibhav#8008', date: '2026-08-10' },
  { name: 'Komal Dinesh Bhosale', email: 'komal_bhosale18@gmail.com', mobile: '9422108735', password: 'Komal@9009!', date: '2026-08-10' },
  { name: 'Akash Mohan Thakur', email: 'thakur.akash@outlook.com', mobile: '9096274518', password: 'Akash#1010', date: '2026-08-10' },

  { name: 'Shweta Ganesh Kale', email: 'shweta.kale@gmail.com', mobile: '7507861392', password: 'Shweta@1111', date: '2026-09-05' },
  { name: 'Pratik Vijay Mane', email: 'pratikmane2001@yahoo.com', mobile: '9822456017', password: 'Pratik#1212', date: '2026-09-05' },
  { name: 'Rutuja Nitin Nikam', email: 'rutuja_nikam@gmail.com', mobile: '9561903284', password: 'Rutuja@1313', date: '2026-09-05' },
  { name: 'Yash Pramod Wagh', email: 'yash.wagh@outlook.com', mobile: '8830217465', password: 'Yash#1414!', date: '2026-09-05' },
  { name: 'Madhuri Santosh Sawant', email: 'madhuri.s.sawant@gmail.com', mobile: '9112648053', password: 'Madhuri@1515', date: '2026-09-05' },
  { name: 'Kunal Sachin Bhalerao', email: 'kunalbhalerao@rediffmail.com', mobile: '9764035821', password: 'Kunal#1616', date: '2026-09-05' },
  { name: 'Divya Mahesh Ghule', email: 'ghule.divya@gmail.com', mobile: '8999372146', password: 'Divya@1717!', date: '2026-09-05' },
  { name: 'Nikhil Arun Kadam', email: 'nikhil.kadam85@yahoo.in', mobile: '9850164327', password: 'Nikhil#1818', date: '2026-09-05' },
  { name: 'Sakshi Hemant Dhumal', email: 'sakshi_dhumal@hotmail.com', mobile: '7218593406', password: 'Sakshi@1919', date: '2026-09-05' },
  { name: 'Harsh Kishor Raut', email: 'harshraut@gmail.com', mobile: '9604781253', password: 'Harsh#2020!', date: '2026-09-05' },

  { name: 'Ankita Yogesh Surve', email: 'ankita.surve@outlook.com', mobile: '9325410687', password: 'Ankita@2121', date: '2026-10-01' },
  { name: 'Sumit Balaji Lokhande', email: 'sumit.lokhande23@gmail.com', mobile: '8421673095', password: 'Sumit#2222', date: '2026-10-01' },
  { name: 'Kavita Shankar Tambe', email: 'kavita_tambe@yahoo.com', mobile: '9730548216', password: 'Kavita@2323!', date: '2026-10-01' },
  { name: 'Aditya Milind Phadke', email: 'aditya.phadke@gmail.com', mobile: '9881207534', password: 'Aditya#2424', date: '2026-10-01' },
  { name: 'Bhakti Sunil Ingle', email: 'bhakti.ingle@rediffmail.com', mobile: '7385926140', password: 'Bhakti@2525', date: '2026-10-01' },
  { name: 'Swapnil Ashok Gawande', email: 'swapnilgawande@gmail.com', mobile: '9921653078', password: 'Swapnil#2626!', date: '2026-10-01' },
  { name: 'Mayuri Pravin Tidke', email: 'mayuri.tidke99@yahoo.in', mobile: '8928146375', password: 'Mayuri@2727', date: '2026-10-01' },
  { name: 'Abhishek Narendra Wankhede', email: 'wankhede.abhishek@outlook.com', mobile: '9503782614', password: 'Abhishek#2828', date: '2026-10-01' },
  { name: 'Trupti Vilas Bhoyar', email: 'trupti_bhoyar@gmail.com', mobile: '9075341862', password: 'Trupti@2929!', date: '2026-10-01' },
  { name: 'Rahul Gopal Meshram', email: 'rahul.meshram@hotmail.com', mobile: '9822670591', password: 'Rahul#3030', date: '2026-10-01' },

  { name: 'Gauri Bhaskar Dongre', email: 'gauri.dongre@gmail.com', mobile: '8668405123', password: 'Gauri@3131', date: '2026-10-20' },
  { name: 'Mangesh Ravindra Ambade', email: 'mangeshambade44@yahoo.com', mobile: '9370128946', password: 'Mangesh#3232!', date: '2026-10-20' },
  { name: 'Pallavi Umesh Kharat', email: 'pallavi_kharat@outlook.com', mobile: '7769453018', password: 'Pallavi@3333', date: '2026-10-20' },
  { name: 'Saurabh Devendra Zade', email: 'saurabh.zade@gmail.com', mobile: '9145803672', password: 'Saurabh#3434', date: '2026-10-20' },
  { name: 'Shital Mukund Raut', email: 'shital.m.raut@rediffmail.com', mobile: '9860219453', password: 'Shital@3535!', date: '2026-10-20' },
  { name: 'Chinmay Satish Deshpande', email: 'chinmaydeshpande@gmail.com', mobile: '8208631749', password: 'Chinmay#3636', date: '2026-10-20' },
  { name: 'Vrushali Anand Hatwar', email: 'vrushali.hatwar21@yahoo.in', mobile: '9689574102', password: 'Vrushali@3737', date: '2026-10-20' },
  { name: 'Gaurav Prashant Bobde', email: 'bobde.gaurav@gmail.com', mobile: '9420365871', password: 'Gaurav#3838!', date: '2026-10-20' },
  { name: 'Pranjal Vinod Naik', email: 'pranjal_naik@hotmail.com', mobile: '7066918245', password: 'Pranjal@3939', date: '2026-10-20' },
  { name: 'Tejas Dilip Borkar', email: 'tejas.borkar@outlook.com', mobile: '9763402519', password: 'Tejas#4040', date: '2026-10-20' },

  { name: 'Ritika Manoj Wadibhasme', email: 'ritika.wadibhasme@gmail.com', mobile: '8483796210', password: 'Ritika@4141!', date: '2026-11-12' },
  { name: 'Piyush Ajay Gedam', email: 'piyushgedam@yahoo.com', mobile: '9890147352', password: 'Piyush#4242', date: '2026-11-12' },
  { name: 'Nupur Rakesh Katole', email: 'nupur_katole08@gmail.com', mobile: '9172680435', password: 'Nupur@4343', date: '2026-11-12' },
  { name: 'Dhananjay Subhash Ukey', email: 'dhananjay.ukey@rediffmail.com', mobile: '9604259718', password: 'Dhananjay#4444!', date: '2026-11-12' },
  { name: 'Samiksha Pandurang Moon', email: 'samiksha.moon@outlook.com', mobile: '7972514063', password: 'Samiksha@4545', date: '2026-11-12' },
  { name: 'Atharva Chandrakant Lanjewar', email: 'atharva.lanjewar@gmail.com', mobile: '9356871204', password: 'Atharva#4646', date: '2026-11-12' },
  { name: 'Isha Mangesh Pimpale', email: 'isha_pimpale@yahoo.in', mobile: '9028463175', password: 'Isha@4747!', date: '2026-11-12' },
  { name: 'Shubham Ramdas Tiwari', email: 'shubham.tiwari96@gmail.com', mobile: '8830925647', password: 'Shubham#4848', date: '2026-11-12' },
  { name: 'Prachi Kamlakar Bhagat', email: 'prachibhagat@hotmail.com', mobile: '9921307486', password: 'Prachi@4949', date: '2026-11-12' },
  { name: 'Sagar Vitthal Wanjari', email: 'sagar.wanjari@outlook.com', mobile: '9594126830', password: 'Sagar#5050!', date: '2026-11-12' }
];

async function insertUsers() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI is missing in .env file');
    }

    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');

    let inserted = 0;
    let skipped = 0;

    for (const user of users) {
      const existingUser = await User.findOne({ email: user.email });

      if (existingUser) {
        console.log('Already exists, skipped:', user.email);
        skipped++;
        continue;
      }

      const hashedPassword = await bcrypt.hash(user.password, 10);

      await User.collection.insertOne({
        name: user.name,
        email: user.email,
        mobile: user.mobile,
        password: hashedPassword,
        role: 'student',
        createdAt: new Date(user.date + 'T12:00:00.000Z'),
        updatedAt: new Date()
      });

      inserted++;
    }

    console.log('-------------------------');
    console.log('Total provided:', users.length);
    console.log('Inserted:', inserted);
    console.log('Skipped:', skipped);
    console.log('-------------------------');

  } catch (error) {
    console.error('Insertion Error:', error);
  } finally {
    await mongoose.disconnect();
    console.log('MongoDB Disconnected');
  }
}

insertUsers();
