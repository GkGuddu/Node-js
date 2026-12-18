const mongoose = require("mongoose");
require("dotenv").config();

const mongoURL = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017";
const databaseName = process.env.MONGODB_DB || "mydatabase";

// Set up the connection to MongoDB
mongoose
  .connect(mongoURL, { dbName: databaseName })
  .then(() => {
    console.log(`Connected to MongoDB database "${databaseName}"`);
  })
  .catch((err) => {
    console.error("Error connecting to MongoDB:", err);
  });
// mongoose
// .connect (mongoURL, {
// useNewUrlParser: true,
// useUnifiedTopology: true
// })

// Get the default connection
// Mongoose maintains a default connection object representing the MongoDB connection.
const db = mongoose.connection;

// Define event listeners for database connection

db.on("disconnected", () => {
  console.log("Disconnected from MongoDB");
});



// Export the database connection 
module.exports = db;