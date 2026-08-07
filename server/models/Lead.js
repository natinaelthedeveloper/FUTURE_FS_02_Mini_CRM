import mongoose from 'mongoose';

const leadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String },
    source: { type: String, default: 'Website' },
    status: { 
      type: String, 
      enum: ['New', 'Contacted', 'Converted', 'Lost'], 
      default: 'New' 
    },
    notes: [
      {
        text: { type: String, required: true },
        createdAt: { type: Date, default: Date.now }
      }
    ],
    // Connects lead strictly to the logged-in user
    user: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: 'User', 
      required: true 
    }
  },
  { timestamps: true }
);

const Lead = mongoose.model('Lead', leadSchema);

export default Lead;