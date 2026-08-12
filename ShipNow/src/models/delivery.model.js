import mongoose from 'mongoose';
import { USER_ROLES } from '../constants/index.js';

const deliverySchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'El usuario es obligatorio']
  },
  name: {
    type: String,
    required: [true, 'El nombre es obligatorio'],
    trim: true,
    minlength: [2, 'El nombre debe tener al menos 2 caracteres'],
    maxlength: [50, 'El nombre no puede tener más de 50 caracteres']
  },
  email: {
    type: String,
    required: [true, 'El email es obligatorio'],
    unique: true,
    trim: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Email inválido']
  },
  phone: {
    type: String,
    required: [true, 'El teléfono es obligatorio'],
    trim: true
  },
  password: {
    type: String,
    required: [true, 'La contraseña es obligatoria'],
    minlength: [6, 'La contraseña debe tener al menos 6 caracteres'],
    select: false
  },
  vehicle: {
    type: {
      type: String,
      enum: ['bicycle', 'motorcycle', 'car', 'van', 'truck'],
      required: [true, 'El tipo de vehículo es obligatorio']
    },
    plate: {
      type: String,
      trim: true,
      uppercase: true
    },
    model: {
      type: String,
      trim: true
    },
    capacity: {
      type: Number, // Capacidad en kg
      min: 0
    }
  },
  zone: {
    type: String,
    required: [true, 'La zona de cobertura es obligatoria'],
    trim: true
  },
  availability: {
    type: Boolean,
    default: true
  },
  status: {
    type: String,
    enum: ['available', 'busy', 'offline', 'inactive'],
    default: 'available'
  },
  rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 0
  },
  totalDeliveries: {
    type: Number,
    default: 0
  },
  currentLocation: {
    lat: {
      type: Number,
      default: 0
    },
    lng: {
      type: Number,
      default: 0
    }
  },
  // Historial de ubicaciones (opcional)
  locationHistory: [{
    lat: Number,
    lng: Number,
    timestamp: {
      type: Date,
      default: Date.now
    }
  }],
  // Documentos del delivery
  documents: [{
    type: {
      type: String,
      enum: ['driver_license', 'id_card', 'vehicle_document']
    },
    url: String,
    verified: {
      type: Boolean,
      default: false
    }
  }]
}, {
  timestamps: true
});

// Método para ocultar contraseña
deliverySchema.methods.toJSON = function() {
  const delivery = this.toObject();
  delete delivery.password;
  delete delivery.__v;
  return delivery;
};

// Middleware: Crear usuario automáticamente si no existe
deliverySchema.pre('save', async function(next) {
  if (this.isNew && !this.user) {
    // Esto lo manejaremos en el servicio
    next();
  }
  next();
});

// Índices
deliverySchema.index({ email: 1 });
deliverySchema.index({ zone: 1 });
deliverySchema.index({ status: 1 });
deliverySchema.index({ 'vehicle.type': 1 });

const Delivery = mongoose.model('Delivery', deliverySchema);

export default Delivery;