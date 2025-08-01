const  mongoose = require("mongoose");

// route handler
const commentSchema = new mongoose.Schema({
    post:{
        type: mongoose.Schema.type.objectId,
        ref: "post" , // refference to the post model
    },
    user: {
        type: String,
        required: true,

    },
    body: {
        type: String,
        require: true,
    },
    body: {
        type: String,
        require: true,
    }

});

// export 

module.exports = mongoose.model("comment", commentSchema); 