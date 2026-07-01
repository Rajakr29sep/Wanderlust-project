const mongoose = require('mongoose');
const initData = require('./data');
const Listing = require('../models/listing');


main().catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/wanderlust');` if your database has auth enabled
  console.log('Database Connected');
}



const initDB = async () => {
  await Listing.deleteMany({});
  initData.data = initData.data.map((obj)=>({
     ...obj,owner:"6a3e268d937cee029012a8e7",
  }));
  await Listing.insertMany(initData.data);
  console.log("data was initialized");
};
initDB();