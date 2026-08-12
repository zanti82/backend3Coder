import mongoose from 'mongoose';
import { 
  ORDER_STATUS, 
  PAYMENT_METHODS, 
  PAYMENT_STATUS 
} from '../constants/index.js';

const orderSchema = new mongoose.Schema({
  orderNumber: {
    type: String,
    unique: true,
    trim: true,
    sparse: true
  },
  client: {
    name: { type: String, required: true, trim: true },
    email: { 
      type: String, 
      required: true, 
      trim: true, 
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Email inválido']
    },
    phone: { type: String, required: true, trim: true },
    address: {
      street: { type: String, required: true },
      city: { type: String, required: true },
      state: { type: String, required: true },
      zipCode: { type: String, required: true },
      country: { type: String, required: true, default: 'Colombia' },
      details: { type: String, trim: true }
    }
  },
  items: [{
    product: { type: String, required: true },
    quantity: { 
      type: Number, 
      required: true, 
      min: [1, 'La cantidad debe ser al menos 1']
    },
    price: { 
      type: Number, 
      required: true, 
      min: [0, 'El precio no puede ser negativo']
    },
    subtotal: { type: Number, required: true }
  }],
  total: {
    type: Number,
    required: true,
    min: [0, 'El total no puede ser negativo']
  },
  status: {
    type: String,
    enum: Object.values(ORDER_STATUS),
    default: ORDER_STATUS.CREATED
  },
  paymentMethod: {
    type: String,
    enum: Object.values(PAYMENT_METHODS),
    required: [true, 'El método de pago es obligatorio']
  },
  paymentStatus: {
    type: String,
    enum: Object.values(PAYMENT_STATUS),
    default: PAYMENT_STATUS.PENDING
  },
  deliveryDate: {
    type: Date,
    required: [true, 'La fecha de entrega es obligatoria']
  },
  priority: {
    type: String,
    enum: ['low', 'normal', 'high'],
    default: 'normal'
  },
  notes: {
    type: String,
    trim: true,
    maxlength: [500, 'Las notas no pueden tener más de 500 caracteres']
  },
  assignedDelivery: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Delivery',
    default: null
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'El usuario creador es obligatorio']
  }
}, {
  timestamps: true
});


// ✅ CORRECTO: Usar function declaration
orderSchema.pre('save', function() {
  // ✅ 'this' es el documento
  if (!this.orderNumber) {
    const timestamp = Date.now().toString().slice(-8);
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    this.orderNumber = `ORD-${timestamp}-${random}`;
  }
   
});

// ✅ CORRECTO: Usar function declaration
orderSchema.pre('save', function() {
  if (this.items && this.items.length > 0) {
    this.total = this.items.reduce((sum, item) => sum + item.subtotal, 0);
  }
  
});

// Índices
orderSchema.index({ orderNumber: 1 }, { unique: true, sparse: true });
orderSchema.index({ 'client.email': 1 });
orderSchema.index({ status: 1 });
orderSchema.index({ deliveryDate: 1 });

const Order = mongoose.model('Order', orderSchema);

export default Order;