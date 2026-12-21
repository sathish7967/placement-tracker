import mongoose from 'mongoose';

export const STATUSES = ['Applied', 'Online Test', 'Interview', 'Offer', 'Rejected'];

const schema = new mongoose.Schema(
  {
    company: { type: String, required: [true, 'Company is required'], trim: true, maxlength: 80 },
    role: { type: String, required: [true, 'Role is required'], trim: true, maxlength: 80 },
    status: { type: String, enum: STATUSES, default: 'Applied' },
    packageLpa: { type: Number, min: [0, 'Package cannot be negative'] },
    nextDate: Date,
  },
  { timestamps: true }
);

export default mongoose.model('Application', schema);
