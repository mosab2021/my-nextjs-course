import mongoose from "mongoose";

if (!process.env.MONGO_URI) {
  throw new Error("MONGO_URI تعریف نشده است.");
}

const connectMongo = async () => {
  if (mongoose.connection.readyState >= 1) return mongoose;
  return mongoose.connect(process.env.MONGO_URI);
};

export default connectMongo;
