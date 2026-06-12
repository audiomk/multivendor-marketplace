import mongoose, { Schema, models, model } from 'mongoose'
import bcrypt from 'bcryptjs'

const VendorProfileSchema = new Schema({
  storeName:       { type: String, default: '' },
  storeSlug:       { type: String, default: '' },
  bio:             { type: String, default: '' },
  logo:            { type: String, default: '' },
  stripeAccountId: { type: String, default: '' },
  isApproved:      { type: Boolean, default: false },
  commission:      { type: Number, default: 10 },
}, { _id: false })

const UserSchema = new Schema({
  name:          { type: String, required: true },
  email:         { type: String, required: true, unique: true, lowercase: true },
  password:      { type: String, select: false },  // hidden by default
  role:          { type: String, enum: ['buyer', 'vendor', 'admin'], default: 'buyer' },
  image:         { type: String, default: '' },
  vendorProfile: { type: VendorProfileSchema, default: null },
}, { timestamps: true })

export const User = models.User || model('User', UserSchema)