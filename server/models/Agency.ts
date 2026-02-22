import mongoose, { Schema, Document } from 'mongoose';

export interface IAgency extends Document {
  name: string;
  plan: string;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}

const AgencySchema: Schema = new Schema({
  name: { type: String, required: true },
  plan: { type: String, enum: ['Free', 'Pro', 'Enterprise'], default: 'Free' },
  status: { type: String, enum: ['Active', 'Inactive', 'Cancelled'], default: 'Active' },
}, { timestamps: true });

AgencySchema.virtual('id').get(function() { return this._id.toHexString(); });
AgencySchema.set('toJSON', { virtuals: true });
AgencySchema.set('toObject', { virtuals: true });

export const Agency = mongoose.model<IAgency>('Agency', AgencySchema);
