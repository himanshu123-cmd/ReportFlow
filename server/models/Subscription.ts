import mongoose, { Schema, Document } from 'mongoose';

export interface ISubscription extends Document {
  agencyId: mongoose.Types.ObjectId;
  plan: string;
  status: string;
  startDate: Date;
  endDate: Date;
  createdAt: Date;
  updatedAt: Date;
}

const SubscriptionSchema: Schema = new Schema({
  agencyId: { type: Schema.Types.ObjectId, ref: 'Agency', required: true },
  plan: { type: String, enum: ['Free', 'Pro', 'Enterprise'], default: 'Free' },
  status: { type: String, enum: ['Active', 'Inactive', 'Cancelled'], default: 'Active' },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true }
}, { timestamps: true });

SubscriptionSchema.virtual('id').get(function() { return this._id.toHexString(); });
SubscriptionSchema.set('toJSON', { virtuals: true });
SubscriptionSchema.set('toObject', { virtuals: true });

export const Subscription = mongoose.model<ISubscription>('Subscription', SubscriptionSchema);
