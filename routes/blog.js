const express = require("express");
const router = express.Router();

// import controller

const { dummyLink } = require("../controllers/linkController" );


// mapping create 

router.get("/dummyRouter", dummyLink);









// export 
module.exports = router;

