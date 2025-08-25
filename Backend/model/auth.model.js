import { MongoClient } from "mongodb";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
const URL = "mongodb://127.0.0.1:27017";
const DB_NAME = "narsimha";

let client;
let db;

// 1. Connect to MongoDB and reuse connection
export const connectDB = async () => {
  if (db) return db; // already connected

  try {
    client = new MongoClient(URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    await client.connect();
    console.log("✅ MongoDB connected successfully");

    db = client.db(DB_NAME);
    return db;
  } catch (error) {
    console.error("❌ DB connection error:", error.message);
    throw error;
  }
};

const database = await connectDB(); // ensure connection exists

export const collection = database.collection("legal");

// 2. Insert Function
export const insertData = async (firstname, lastname, email, mobileno, password) => {
  try {
    const database = await connectDB(); // ensure connection exists
    const collection = database.collection("legal");

    const result = await collection.insertOne({
      firstname,
      lastname,
      email,
      mobileno,
      password,
    });

    console.log("✅ Inserted with _id:", result.insertedId);
  } catch (err) {
    console.error("❌ Insert error:", err.message);
  }
};



export const existEmail=async(email)=>{
    const database = await connectDB(); // ensure connection exists

    const collection = database.collection("legal");

    return await collection.findOne({email});
}

export const hashPassword = async (password) => {
  const saltRounds = 10; // recommended
  return await bcrypt.hash(password, saltRounds);
};

export const getPass=async(email)=>{
     const database = await connectDB(); // ensure connection exists

    const collection = database.collection("legal");

    const user= await collection.findOne({email});
    return user ? user.password:null;
}

export const generateToken=(email,password)=>{
  return jwt.sign({email,password},'asdf',{
    expiresIn:"2m",
  });
}