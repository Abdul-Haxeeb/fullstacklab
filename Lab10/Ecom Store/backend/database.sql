CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL CHECK (trim(name) <> ''),
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL
);

CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  name TEXT UNIQUE NOT NULL CHECK (trim(name) <> ''),
  price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
  category TEXT NOT NULL,
  image TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  rating NUMERIC(2, 1) DEFAULT 0,
  reviews INTEGER DEFAULT 0
);

CREATE TABLE cart_items (
  id SERIAL PRIMARY KEY,
  cart_id UUID NOT NULL,
  product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  UNIQUE (cart_id, product_id)
);

INSERT INTO products (name, price, category, image, description, rating, reviews)
VALUES
  ('Royal Silver Chain', 3499, 'Chains', '/images/royal-silver-chain.jpg', 'Elegant silver-tone chain designed for everyday wear with a clean and premium finish.', 5, 18),
  ('Classic Hand Chain', 2799, 'Hand Chains', '/images/classic-hand-chain.jpg', 'A simple and stylish hand chain that works perfectly with both traditional and casual outfits.', 4.5, 11),
  ('Black Steel Chain', 3999, 'Chains', '/images/black-steel-chain.jpg', 'Bold black-finish chain for a modern and confident everyday look.', 5, 9),
  ('Classic Signet Ring', 2499, 'Rings', '/images/classic-signet-ring.jpg', 'A clean signet-style ring with a premium finish designed for a timeless appearance.', 5, 14),
  ('Urban Steel Bracelet', 2999, 'Bracelets', '/images/urban-steel-bracelet.jpg', 'Strong and minimal bracelet made for casual outfits and everyday use.', 4.5, 21),
  ('Royal Bead Bracelet', 1999, 'Bracelets', '/images/royal-bead-bracelet.jpg', 'Beaded bracelet with a traditional touch and modern finishing.', 5, 16),
  ('Beard Care Kit', 2299, 'Grooming', '/images/beard-care-kit.jpg', 'Complete beard grooming set for keeping your beard clean, soft and well maintained.', 5, 27),
  ('Daily Grooming Set', 2799, 'Grooming', '/images/daily-grooming-set.jpg', 'Everyday men''s grooming essentials packed together for a simple daily routine.', 4.5, 12),
  ('Nafees Signature', 3499, 'Grooming', '/images/nafees-signature.jpg', 'A sophisticated fragrance created for formal occasions and everyday confidence.', 5, 19);
