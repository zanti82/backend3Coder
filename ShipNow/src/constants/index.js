
// ============================
// ROLES DE USUARIOS
// ============================
export const USER_ROLES = {
    ADMIN: 'admin',
    CUSTOMER: 'customer',
    DRIVER: 'driver',
    STORE: 'store'
  };
  
  // ============================
  // ESTADOS DE ÓRDENES
  // ============================
  export const ORDER_STATUS = {
    CREATED: 'created',
    ASSIGNED: 'assigned',
    PICKED_UP: 'picked_up',
    IN_TRANSIT: 'in_transit',
    DELIVERED: 'delivered',
    CANCELLED: 'cancelled'
  };
  
  // ============================
  // PRIORIDADES DE ENTREGA
  // ============================
  export const DELIVERY_PRIORITY = {
    LOW: 'low',
    NORMAL: 'normal',
    HIGH: 'high'
  };
  
  // ============================
  // TIPOS DE DOCUMENTOS
  // ============================
  export const DOCUMENT_TYPES = {
    USER_DOCUMENT: 'user_document',
    DRIVER_LICENSE: 'driver_license',
    DELIVERY_PROOF: 'delivery_proof'
  };
  
  // ============================
  // MÉTODOS DE PAGO
  // ============================
  export const PAYMENT_METHODS = {
    CASH: 'cash',
    CREDIT_CARD: 'credit_card',
    DEBIT_CARD: 'debit_card',
    TRANSFER: 'transfer',
    DIGITAL_WALLET: 'digital_wallet'
  };
  
  // ============================
  // ESTADOS DE PAGO
  // ============================
  export const PAYMENT_STATUS = {
    PENDING: 'pending',
    PAID: 'paid',
    FAILED: 'failed',
    REFUNDED: 'refunded'
  };
  
  // ============================
  // ROLES VÁLIDOS (para validaciones)
  // ============================
  export const VALID_ROLES = Object.values(USER_ROLES);
  export const VALID_ORDER_STATUSES = Object.values(ORDER_STATUS);
  export const VALID_PRIORITIES = Object.values(DELIVERY_PRIORITY);
  export const VALID_DOCUMENT_TYPES = Object.values(DOCUMENT_TYPES);