const mongoose = require('mongoose');
async function connctionToDb(){
    try {
        await mongoose.connect(process.env.url_db);
        console.log("connection to db are successefully connected");
    } catch (error) {
        console.error("failled to connect with Db")
    }
}
module.exports = connctionToDb;