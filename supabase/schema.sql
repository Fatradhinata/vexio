-- Vexio PostgreSQL Schema (Supabase Ready)
-- 8 Core Tables: users, convections, categories, products, orders, order_items, invoices, financial_records

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name varchar(100) NOT NULL,
  email varchar(150) UNIQUE NOT NULL,
  password_hash text NOT NULL,
  phone varchar(20) NOT NULL,
  role varchar(20) NOT NULL CHECK (role IN ('CUSTOMER', 'VENDOR', 'SUPER_ADMIN')),
  created_at timestamp NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS convections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  shop_name varchar(120) NOT NULL,
  province varchar(100) NOT NULL,
  city varchar(100) NOT NULL,
  address text NOT NULL,
  description text NOT NULL,
  bank_account varchar(100) NOT NULL,
  is_verified boolean NOT NULL DEFAULT false,
  created_at timestamp NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name varchar(80) NOT NULL,
  slug varchar(80) UNIQUE NOT NULL
);

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  convection_id uuid NOT NULL REFERENCES convections(id) ON DELETE CASCADE,
  category_id uuid NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
  name varchar(150) NOT NULL,
  description text NOT NULL,
  price integer NOT NULL CHECK (price >= 0),
  min_order integer NOT NULL DEFAULT 12 CHECK (min_order >= 1),
  image_url text NOT NULL,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamp NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_code varchar(30) UNIQUE NOT NULL,
  customer_id uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  convection_id uuid NOT NULL REFERENCES convections(id) ON DELETE RESTRICT,
  total_amount integer NOT NULL CHECK (total_amount >= 0),
  notes text,
  status varchar(20) NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'PROCESSING', 'SHIPPED', 'COMPLETED', 'CANCELLED')),
  created_at timestamp NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id uuid NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
  size_detail varchar(150) NOT NULL,
  quantity integer NOT NULL CHECK (quantity >= 1),
  unit_price integer NOT NULL CHECK (unit_price >= 0),
  subtotal integer NOT NULL CHECK (subtotal >= 0)
);

CREATE TABLE IF NOT EXISTS invoices (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_number varchar(30) UNIQUE NOT NULL,
  order_id uuid UNIQUE NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  convection_id uuid NOT NULL REFERENCES convections(id) ON DELETE RESTRICT,
  total_amount integer NOT NULL CHECK (total_amount >= 0),
  payment_status varchar(30) NOT NULL DEFAULT 'UNPAID' CHECK (payment_status IN ('UNPAID', 'WAITING_VERIFICATION', 'PAID')),
  payment_proof_url text,
  issued_at timestamp NOT NULL DEFAULT now(),
  paid_at timestamp
);

CREATE TABLE IF NOT EXISTS financial_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  convection_id uuid NOT NULL REFERENCES convections(id) ON DELETE CASCADE,
  invoice_id uuid REFERENCES invoices(id) ON DELETE SET NULL,
  type varchar(10) NOT NULL CHECK (type IN ('INCOME', 'EXPENSE')),
  category varchar(50) NOT NULL,
  amount integer NOT NULL CHECK (amount >= 0),
  description text NOT NULL,
  record_date date NOT NULL DEFAULT CURRENT_DATE,
  created_at timestamp NOT NULL DEFAULT now()
);

GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO anon, authenticated, service_role;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated, service_role;
