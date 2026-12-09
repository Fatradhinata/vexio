export type UserRole = "CUSTOMER" | "VENDOR" | "SUPER_ADMIN";

export type OrderStatus = "PENDING" | "PROCESSING" | "SHIPPED" | "COMPLETED" | "CANCELLED";

export type PaymentStatus = "UNPAID" | "WAITING_VERIFICATION" | "PAID";

export type FinancialType = "INCOME" | "EXPENSE";

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  created_at: string;
}

export interface Convection {
  id: string;
  user_id: string;
  shop_name: string;
  province: string;
  city: string;
  address: string;
  description: string;
  bank_account: string;
  phone?: string;
  is_verified: boolean;
  created_at: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface Product {
  id: string;
  convection_id: string;
  category_id: string;
  name: string;
  description: string;
  price: number;
  min_order: number;
  image_url: string;
  is_active: boolean;
  created_at: string;
}

export interface Order {
  id: string;
  order_code: string;
  customer_id: string;
  customer_name: string;
  convection_id: string;
  total_amount: number;
  notes: string;
  status: OrderStatus;
  created_at: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  product_name: string;
  size_detail: string;
  quantity: number;
  unit_price: number;
  subtotal: number;
}

export interface Invoice {
  id: string;
  invoice_number: string;
  order_id: string;
  convection_id: string;
  total_amount: number;
  payment_status: PaymentStatus;
  payment_proof_url: string | null;
  issued_at: string;
  paid_at: string | null;
}

export interface FinancialRecord {
  id: string;
  convection_id: string;
  invoice_id: string | null;
  type: FinancialType;
  category: string;
  amount: number;
  description: string;
  record_date: string;
  created_at: string;
}
