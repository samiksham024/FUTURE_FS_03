const mongoose = require('mongoose');

const uri = "mongodb+srv://samiksham024_db_user:24sami@cluster0.x35nrux.mongodb.net/?appName=Cluster0";

console.log("Testing MongoDB Connection...");
console.log("URI:", uri);

mongoose.connect(uri)
    .then(() => {
        console.log("SUCCESS: Connected to MongoDB!");
        process.exit(0);
    })
    .catch(err => {
        console.error("FAILURE: Could not connect.");
        console.error("Error Name:", err.name);
        console.error("Error Code:", err.code);
        console.error("Error CodeName:", err.codeName);
        console.error("Full Error:", err);
        process.exit(1);
    });
