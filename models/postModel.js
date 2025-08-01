 
const  mongoose = require("mongoose");

 const postSchma = new mongoose.Schema({
     
    title: {
         type: String,
            required: true,
    },

    body: {
         type: String,
            required: true,
    },
    like: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "like",
    }],

    comments: [{
        type: mongoose.Schema.type.ObjectId,
        ref: "comment",
    }]

        
        
        
 });

 module.exports = mongoose.model("post", postSchma);