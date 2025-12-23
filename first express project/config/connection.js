const mongoose = require('mongoose');
async function connection(){
    try {
        await mongoose.connect("mongodb://localhost:27017/bookStoreDb");
        console.log('connection to db are successfully')
    } catch (error) {
        console.error("connection to db are Failled")
    }
}
module.exports = connection;