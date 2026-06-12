import { Schema, models, model } from 'mongoose'

const OrderItemSchema = new Schema({
  productId: { type: Schema.Types.ObjectId, ref: 'Product' },
  name:      String,
  price:     Number,
  quantity:  Number,
  image:     String,
}, { _id: false })

const VendorOrderSchema = new Schema({
  vendorId:        { type: Schema.Types.ObjectId, ref: 'User' },
  items:           [OrderItemSchema],
  subtotal:        Number,
  commission:      Number,
  vendorPayout:    Number,
  status:          {
    type:    String,
    enum:    ['pending', 'processing', 'shipped', 'delivered'],
    default: 'pending'
  },
  stripeTransferId: String,
}, { _id: false })

const OrderSchema = new Schema({
  buyerId:         { type: Schema.Types.ObjectId, ref: 'User', required: true },
  vendorOrders:    [VendorOrderSchema],
  shippingAddress: {
    fullName: String,
    address:  String,
    city:     String,
    country:  String,
    zip:      String,
  },
  totalAmount:     Number,
  paymentIntentId: String,
}, { timestamps: true })

export const Order = models.Order || model('Order', OrderSchema)