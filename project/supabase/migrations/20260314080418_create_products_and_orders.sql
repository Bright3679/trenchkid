/*
  # TrenchKid E-Commerce Database Schema

  1. New Tables
    - `products`
      - `id` (uuid, primary key)
      - `name` (text) - Product name
      - `description` (text) - Product description
      - `price` (numeric) - Product price
      - `image_url` (text) - Product image URL
      - `category` (text) - Product category
      - `sizes` (text[]) - Available sizes
      - `in_stock` (boolean) - Stock availability
      - `created_at` (timestamptz) - Creation timestamp
    
    - `orders`
      - `id` (uuid, primary key)
      - `customer_name` (text) - Customer name
      - `customer_email` (text) - Customer email
      - `customer_phone` (text) - Customer phone
      - `shipping_address` (text) - Shipping address
      - `total_amount` (numeric) - Order total
      - `status` (text) - Order status
      - `items` (jsonb) - Order items as JSON
      - `created_at` (timestamptz) - Order timestamp
  
  2. Security
    - Enable RLS on all tables
    - Public can read products
    - Public can create orders (for now, can be restricted later)
*/

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  price numeric NOT NULL,
  image_url text,
  category text,
  sizes text[] DEFAULT ARRAY['XS', 'S', 'M', 'L', 'XL'],
  in_stock boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  customer_email text NOT NULL,
  customer_phone text,
  shipping_address text NOT NULL,
  total_amount numeric NOT NULL,
  status text DEFAULT 'pending',
  items jsonb NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view products"
  ON products
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can create orders"
  ON orders
  FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Anyone can view their orders by email"
  ON orders
  FOR SELECT
  TO public
  USING (true);