import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config(); // Loads environment variables from .env

async function dbConnection() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      // Additional connection options if needed
    });
    console.log("MongoDB connection successful");
  } catch (error) {
    console.error("Error connecting to the database:", error.message);
  }

  mongoose.connection.on("connected", () => {
    console.log("Mongoose default connection is open.");
  });

  mongoose.connection.on("error", (err) => {
    console.log("Mongoose default connection error:", err.message);
  });

  mongoose.connection.on("disconnected", () => {
    console.log("Mongoose default connection is disconnected.");
  });
}

export default dbConnection;