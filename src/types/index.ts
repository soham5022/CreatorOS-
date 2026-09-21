export type ContentPlatform = 'instagram' | 'youtube' | 'linkedin' | 'x' | 'tiktok' | 'website' | 'newsletter';

export type ContentType = 'post' | 'carousel' | 'story' | 'video' | 'short' | 'article' | 'ebook' | 'digital_product';

export type ContentStatus = 'idea' | 'draft' | 'ready' | 'scheduled' | 'published' | 'archived';

export type ProductType = 'ebook' | 'template' | 'course' | 'preset' | 'download' | 'service' | 'membership' | 'checklist';

export interface CreatorProfile {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  bio: string;
  niche: string;
  category: string;
  targetAudience: string;
  monthlyRevenueGoal: number;
  currentMonthlyRevenue: number;
  previousMonthlyRevenue: number;
  currency: string;
  connectedPlatforms: {
    platform: ContentPlatform;
    connected: boolean;
    handle: string;
    followers: number;
  }[];
  theme: 'dark' | 'light' | 'midnight';
  accentColor: string;
  momentum: {
    audience: number;
    content: number;
    products: number;
    revenue: number;
    consistency: number;
    totalScore: number;
  };
}

export interface TodayTask {
  id: string;
  title: string;
  priority: 'high' | 'medium' | 'low';
  estimatedMins: number;
  completed: boolean;
  category: string;
}

export interface Product {
  id: string;
  creatorId: string;
  title: string;
  type: ProductType;
  price: number;
  currency: string;
  description: string;
  salesCopy?: string;
  coverImage: string;
  features: string[];
  deliverableUrl?: string;
  status: 'draft' | 'published';
  salesCount: number;
  revenue: number;
  rating: number;
  reviewCount: number;
  createdAt: string;
  updatedAt: string;
  faq?: { question: string; answer: string }[];
}

export interface ContentItem {
  id: string;
  creatorId: string;
  title: string;
  platform: ContentPlatform;
  type: ContentType;
  status: ContentStatus;
  publishDate: string;
  contentPillar: string;
  caption: string;
  mediaUrl?: string;
  slides?: { title: string; body: string; visualNotes?: string }[];
  metrics: {
    reach: number;
    engagementRate: number;
    saves: number;
    shares: number;
    clicks: number;
    revenueAttributed: number;
  };
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  avatar: string;
  totalSpent: number;
  productsPurchased: string[];
  lastPurchaseDate: string;
  customerSince: string;
  tag: 'VIP' | 'Repeat' | 'New' | 'Member';
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  productTitle: string;
  productId: string;
  amount: number;
  currency: string;
  date: string;
  status: 'completed' | 'refunded' | 'pending';
  paymentMethod: string;
}

export interface ContentPillar {
  id: string;
  name: string;
  color: string;
  postCount: number;
  avgEngagement: number;
  totalSaves: number;
  revenueGenerated: number;
}

export interface AIChatMessage {
  id: string;
  sender: 'user' | 'copilot';
  text: string;
  timestamp: string;
  actionCard?: {
    type: 'create_content' | 'create_product' | 'view_analytics' | 'schedule_post' | 'view_store';
    title: string;
    description: string;
    buttonText: string;
    targetRoute: string;
  };
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  time: string;
  read: boolean;
  type: 'sale' | 'follower' | 'ai' | 'system' | 'schedule';
}
