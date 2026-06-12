import { Schema, models, model } from 'mongoose'

const ReviewSchema = new Schema({
  productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
  buyerId:   { type: Schema.Types.ObjectId, ref: 'User',    required: true },
  rating:    { type: Number, required: true, min: 1, max: 5 },
  comment:   { type: String, default: '' },
}, { timestamps: true })

// One review per buyer per product
ReviewSchema.index({ productId: 1, buyerId: 1 }, { unique: true })

export const Review = models.Review || model('Review', ReviewSchema)