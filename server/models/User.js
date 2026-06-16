import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  githubId: { type: String, required: true, unique: true },
  username: String,
  accessToken: String,
  email: String,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('User', userSchema);