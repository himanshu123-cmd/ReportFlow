import mongoose, { Schema, Document } from 'mongoose';

export interface IClient extends Document {
  name: string;
  email?: string;
  agencyId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const ClientSchema: Schema = new Schema({
  name: { type: String, required: true },
  email: { type: String },
  agencyId: { type: Schema.Types.ObjectId, ref: 'Agency', required: true }
}, { timestamps: true });

ClientSchema.virtual('id').get(function() { return this._id.toHexString(); });
ClientSchema.set('toJSON', { virtuals: true });
ClientSchema.set('toObject', { virtuals: true });

export const Client = mongoose.model<IClient>('Client', ClientSchema);
