import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const connection = await mongoose.connect(process.env.MONGO_URI, {
      dbName: "tenant_quad",
    });

    console.log(`MongoDB Connected: ${connection.connection.host} 🚀`);
  } catch (error) {
    console.error("DB Connection Error ❌", error.message);
    process.exit(1);
  }
};

export default connectDB;