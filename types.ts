export enum Category {
  COFFEE = 'Coffee',
  TEA = 'Tea',
  SNACKS = 'Snacks',
  DESSERTS = 'Desserts',
  BEVERAGES = 'Beverages',
  MEALS = 'Meals'
}

export enum OrderStatus {
  PENDING = 'Pending',
  PREPARING = 'Preparing',
  COMPLETED = 'Completed',
  CANCELLED = 'Cancelled'
}

export enum PaymentMethod {
  CASH = 'Cash',
  CARD = 'Card',
  UPI = 'UPI'
}

export type UserRole = 'super_admin' | 'admin' | 'staff';

export interface Outlet {
  id: string;
  name: string;
  address: string;
  isActive: boolean;
  createdAt: number;
}

export interface User {
  id: string;
  username: string; // Used for login simulation
  role: UserRole;
  outletId?: string; // Null for super_admin, required for admin/staff
  name: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: Category;
  price: number;
  description?: string;
  isAvailable: boolean;
  image?: string;
  stockId?: string; // Links to inventory
  ingredients?: { stockId: string; quantity: number }[]; // For auto-deduction
}

export interface InventoryItem {
  id: string;
  name: string;
  quantity: number; // In usage units
  usageUnit: string; // e.g. 'g', 'ml', 'pcs'
  purchaseUnit: string; // e.g. 'kg', 'L', 'box'
  conversionRatio: number; // How many usage units in one purchase unit
  threshold: number; // Low stock alert level
  reorderLevel: number; // Target quantity to reorder up to
  costPerUnit: number; // Cost per usage unit
  preferredSupplierId?: string;
}

export interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  address?: string;
}

export interface Purchase {
  id: string;
  supplierId: string;
  inventoryItemId: string;
  purchaseQuantity: number; // In purchase units
  totalCost: number;
  date: number;
}

export interface OrderItem {
  id: string;
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
  notes?: string;
}

export interface Order {
  id: string;
  customerName: string; // Optional for quick orders
  items: OrderItem[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  timestamp: number;
}

export interface UsageLog {
  id: string;
  inventoryItemId: string;
  itemName: string;
  quantityUsed: number;
  unit: string;
  action: 'IN' | 'OUT'; // IN = Return/Leftover, OUT = Takeaway/Usage
  timestamp: number;
  note?: string;
  performedBy: string; // Name or Role of person
  previousQuantity: number; // Stock before action
  newQuantity: number; // Stock after action
}

export interface CafeSettings {
  id: string;
  cafeName: string;
  email: string;
  taxRate: number;
  currency: string;
}