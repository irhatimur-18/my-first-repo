// import mongoose from "mongoose";

// const connectDB = async () => {
//   try {
//     if (!process.env.DATABASE_URL) {
//       throw new Error("DATABASE_URL is not set in environment variables.");
//     }

//     const conn = await mongoose.connect(process.env.DATABASE_URL, {
//       dbName: "MYPROJECT",
//     });

//     console.log("MongoDB connected:", conn.connection.host);

//   } catch (error) {
//     console.error("Error connecting to MongoDB:", error.message);
//     process.exit(1);
//   }
// };

// export default connectDB;
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

export default connectDB;