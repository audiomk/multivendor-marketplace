import { Schema, models, model } from 'mongoose'

const ProductSchema = new Schema({
  vendorId:    { type: Schema.Types.ObjectId, ref: 'User', required: true },
  name:        { type: String, required: true },
  slug:        { type: String, required: true, unique: true },
  description: { type: String, default: '' },
  price:       { type: Number, required: true },
  images:      [String],
  category:    { type: String, required: true },
  stock:       { type: Number, default: 0 },
  rating:      { type: Number, default: 0 },
  numReviews:  { type: Number, default: 0 },
  isActive:    { type: Boolean, default: true },
}, { timestamps: true })

export const Product = models.Product || model('Product', ProductSchema)