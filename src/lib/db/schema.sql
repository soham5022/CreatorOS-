-- CreatorOS Database Schema for PostgreSQL / Supabase

-- 1. Users and Profiles
CREATE TABLE IF NOT EXISTS creator_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  handle VARCHAR(100) UNIQUE NOT NULL,
  avatar_url TEXT,
  bio TEXT,
  niche VARCHAR(100),
  category VARCHAR(100),
  target_audience TEXT,
  monthly_revenue_goal NUMERIC DEFAULT 100000,
  currency VARCHAR(10) DEFAULT '₹',
  theme VARCHAR(20) DEFAULT 'dark',
  accent_color VARCHAR(20) DEFAULT '#6366f1',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Social Accounts & Integrations
CREATE TABLE IF NOT EXISTS social_accounts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id UUID REFERENCES creator_profiles(id) ON DELETE CASCADE,
  platform VARCHAR(50) NOT NULL,
  platform_handle VARCHAR(100),
  followers_count INT DEFAULT 0,
  access_token TEXT,
  connected_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Content Hub & Pillars
CREATE TABLE IF NOT EXISTS content_pillars (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id UUID REFERENCES creator_profiles(id) ON DELETE CASCADE,
  name VARCHAR(100) NOT NULL,
  color VARCHAR(20) DEFAULT '#6366f1',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id UUID REFERENCES creator_profiles(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  platform VARCHAR(50) NOT NULL,
  content_type VARCHAR(50) NOT NULL,
  status VARCHAR(50) DEFAULT 'idea',
  publish_date TIMESTAMPTZ,
  content_pillar VARCHAR(100),
  caption TEXT,
  media_url TEXT,
  slides JSONB,
  reach INT DEFAULT 0,
  engagement_rate NUMERIC DEFAULT 0.0,
  saves INT DEFAULT 0,
  shares INT DEFAULT 0,
  clicks INT DEFAULT 0,
  revenue_attributed NUMERIC DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Products & Storefront
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id UUID REFERENCES creator_profiles(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  product_type VARCHAR(50) NOT NULL,
  price NUMERIC NOT NULL,
  currency VARCHAR(10) DEFAULT '₹',
  description TEXT,
  sales_copy TEXT,
  cover_image TEXT,
  features JSONB,
  deliverable_url TEXT,
  status VARCHAR(20) DEFAULT 'draft',
  sales_count INT DEFAULT 0,
  revenue NUMERIC DEFAULT 0,
  rating NUMERIC DEFAULT 5.0,
  review_count INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Orders & Customers
CREATE TABLE IF NOT EXISTS customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id UUID REFERENCES creator_profiles(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  avatar_url TEXT,
  total_spent NUMERIC DEFAULT 0,
  products_purchased JSONB DEFAULT '[]'::jsonb,
  customer_since TIMESTAMPTZ DEFAULT NOW(),
  tag VARCHAR(50) DEFAULT 'New'
);

CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id UUID REFERENCES creator_profiles(id) ON DELETE CASCADE,
  order_number VARCHAR(50) UNIQUE NOT NULL,
  customer_id UUID REFERENCES customers(id),
  product_id UUID REFERENCES products(id),
  amount NUMERIC NOT NULL,
  currency VARCHAR(10) DEFAULT '₹',
  payment_method VARCHAR(50),
  status VARCHAR(50) DEFAULT 'completed',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Row Level Security Policies
ALTER TABLE creator_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE content ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users access own creator profile" ON creator_profiles
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Public views published products" ON products
  FOR SELECT USING (status = 'published');

CREATE POLICY "Creators manage own products" ON products
  FOR ALL USING (auth.uid() IN (SELECT user_id FROM creator_profiles WHERE id = products.creator_id));
