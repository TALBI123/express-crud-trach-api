const mongoose = require('mongoose');
const Author_Shema = new mongoose.Schema({
    name:{
        type:String,
        require:true
    },
    profile_img:{
        type:String
    }
    ,
    email:{
        type:String,
        require:true
    },
});
const Author = new mongoose.model("Author",Author_Shema);
module.exports = Author;