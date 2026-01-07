import mongoose from 'mongoose';
export const connectDB = async () => {
  try {
    const { MONGO_URL } = process.env;
    if (!MONGO_URL) {
      throw new Error('MONGo_URL is not defined in environment variables');
    }
    const conn = await mongoose.connect(process.env.MONGO_URL);
    console.log('MongoDB connected', conn.connection.host);
  } catch (err) {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  }
};
