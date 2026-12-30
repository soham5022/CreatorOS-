import { workspace, profile as activeProfile } from '../workspace'
import React, { createContext, useContext, useState, useEffect } from 'react';
import type {
  CreatorProfile,
  Product,
  ContentItem,
  Customer,
  Order,
  ContentPillar,
  TodayTask,
  AIChatMessage,
  NotificationItem,
} from '../types';
import {
  INITIAL_CREATOR_PROFILE,
  INITIAL_PRODUCTS,
  INITIAL_CONTENT,
  INITIAL_CUSTOMERS,
  INITIAL_ORDERS,
  INITIAL_PILLARS,
  INITIAL_TODAY_TASKS,
  INITIAL_NOTIFICATIONS,
  INITIAL_AI_MESSAGES,
} from '../lib/db/mockData';

interface CreatorContextType {
  profile: CreatorProfile;
  products: Product[];
  content: ContentItem[];
  customers: Customer[];
  orders: Order[];
  pillars: ContentPillar[];
  tasks: TodayTask[];
  notifications: NotificationItem[];
  aiMessages: AIChatMessage[];
  
  // Actions & CRUD
  updateProfile: (updates: Partial<CreatorProfile>) => void;
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt' | 'salesCount' | 'revenue' | 'rating' | 'reviewCount'>) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  
  addContent: (content: Omit<ContentItem, 'id' | 'metrics'>) => void;
  updateContentStatus: (id: string, status: ContentItem['status']) => void;
  deleteContent: (id: string) => void;
  
  toggleTask: (id: string) => void;
  addTask: (title: string, priority: TodayTask['priority'], estimatedMins: number) => void;
  
  processDemoCheckout: (productId: string, customerName: string, customerEmail: string) => Order;
  sendAIMessage: (text: string) => Promise<void>;
  markNotificationsAsRead: () => void;
  
  // Navigation & Palette
  commandPaletteOpen: boolean;
  setCommandPaletteOpen: (open: boolean) => void;
  copilotDrawerOpen: boolean;
  setCopilotDrawerOpen: (open: boolean) => void;
}

const CreatorContext = createContext<CreatorContextType | undefined>(undefined);

export const CreatorProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const account = activeProfile()
  const [profile, setProfile] = useState<CreatorProfile>(() => {
    const saved = workspace.getItem('creatoros_profile');
    return saved ? JSON.parse(saved) : account ? { ...INITIAL_CREATOR_PROFILE, id: account.id, name: account.name,
      handle: account.name.replace(/[^a-z0-9]/g,''), bio: '', avatar: '', currentMonthlyRevenue: 0,
      previousMonthlyRevenue: 0, connectedPlatforms: INITIAL_CREATOR_PROFILE.connectedPlatforms.map(p => ({...p, connected: false, handle: '', followers: 0})) } : INITIAL_CREATOR_PROFILE;
  });

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = workspace.getItem('creatoros_products');
    return saved ? JSON.parse(saved) : account ? [] : INITIAL_PRODUCTS;
  });

  const [content, setContent] = useState<ContentItem[]>(() => {
    const saved = workspace.getItem('creatoros_content');
    return saved ? JSON.parse(saved) : account ? [] : INITIAL_CONTENT;
  });

  const [customers, setCustomers] = useState<Customer[]>(() => {
    const saved = workspace.getItem('creatoros_customers');
    return saved ? JSON.parse(saved) : account ? [] : INITIAL_CUSTOMERS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = workspace.getItem('creatoros_orders');
    return saved ? JSON.parse(saved) : account ? [] : INITIAL_ORDERS;
  });

  const [pillars] = useState<ContentPillar[]>(INITIAL_PILLARS);

  const [tasks, setTasks] = useState<TodayTask[]>(() => {
    const saved = workspace.getItem('creatoros_tasks');
    return saved ? JSON.parse(saved) : account ? [] : INITIAL_TODAY_TASKS;
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [aiMessages, setAiMessages] = useState<AIChatMessage[]>(INITIAL_AI_MESSAGES);
  
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [copilotDrawerOpen, setCopilotDrawerOpen] = useState(false);

  // Persistence hooks
  useEffect(() => {
    workspace.setItem('creatoros_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    workspace.setItem('creatoros_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    workspace.setItem('creatoros_content', JSON.stringify(content));
  }, [content]);

  useEffect(() => {
    workspace.setItem('creatoros_customers', JSON.stringify(customers));
  }, [customers]);

  useEffect(() => {
    workspace.setItem('creatoros_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    workspace.setItem('creatoros_tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Profile update
  const updateProfile = (updates: Partial<CreatorProfile>) => {
    setProfile((prev) => ({ ...prev, ...updates }));
  };

  // Product CRUD
  const addProduct = (productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt' | 'salesCount' | 'revenue' | 'rating' | 'reviewCount'>) => {
    const now = new Date().toISOString().split('T')[0];
    const newProduct: Product = {
      ...productData,
      id: `prod_${Date.now()}`,
      createdAt: now,
      updatedAt: now,
      salesCount: 0,
      revenue: 0,
      rating: 5.0,
      reviewCount: 0,
    };
    setProducts((prev) => [newProduct, ...prev]);
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString().split('T')[0] } : p))
    );
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  // Content CRUD
  const addContent = (contentData: Omit<ContentItem, 'id' | 'metrics'>) => {
    const newContent: ContentItem = {
      ...contentData,
      id: `content_${Date.now()}`,
      metrics: { reach: 0, engagementRate: 0, saves: 0, shares: 0, clicks: 0, revenueAttributed: 0 },
    };
    setContent((prev) => [newContent, ...prev]);
  };

  const updateContentStatus = (id: string, status: ContentItem['status']) => {
    setContent((prev) => prev.map((c) => (c.id === id ? { ...c, status } : c)));
  };

  const deleteContent = (id: string) => {
    setContent((prev) => prev.filter((c) => c.id !== id));
  };

  // Task actions
  const toggleTask = (id: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const addTask = (title: string, priority: TodayTask['priority'], estimatedMins: number) => {
    const newTask: TodayTask = {
      id: `task_${Date.now()}`,
      title,
      priority,
      estimatedMins,
      completed: false,
      category: 'General',
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  // Real Demo Checkout Processor
  const processDemoCheckout = (productId: string, customerName: string, customerEmail: string): Order => {
    const targetProd = products.find((p) => p.id === productId) || products[0];
    const orderNum = `#COS-${Math.floor(1000 + Math.random() * 9000)}`;

    const newOrder: Order = {
      id: `ord_${Date.now()}`,
      orderNumber: orderNum,
      customerName,
      customerEmail,
      productTitle: targetProd.title,
      productId: targetProd.id,
      amount: targetProd.price,
      currency: targetProd.currency,
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      status: 'completed',
      paymentMethod: 'UPI / Demo Pay',
    };

    // Update Product Sales & Revenue
    updateProduct(targetProd.id, {
      salesCount: targetProd.salesCount + 1,
      revenue: targetProd.revenue + targetProd.price,
    });

    // Update Profile Total Revenue
    setProfile((prev) => ({
      ...prev,
      currentMonthlyRevenue: prev.currentMonthlyRevenue + targetProd.price,
    }));

    // Add or Update Customer Record
    setCustomers((prev) => {
      const existing = prev.find((c) => c.email.toLowerCase() === customerEmail.toLowerCase());
      if (existing) {
        return prev.map((c) =>
          c.email.toLowerCase() === customerEmail.toLowerCase()
            ? {
                ...c,
                totalSpent: c.totalSpent + targetProd.price,
                productsPurchased: Array.from(new Set([...c.productsPurchased, targetProd.title])),
                lastPurchaseDate: new Date().toISOString().split('T')[0],
                tag: 'Repeat',
              }
            : c
        );
      } else {
        const newCust: Customer = {
          id: `cust_${Date.now()}`,
          name: customerName,
          email: customerEmail,
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${customerName}`,
          totalSpent: targetProd.price,
          productsPurchased: [targetProd.title],
          lastPurchaseDate: new Date().toISOString().split('T')[0],
          customerSince: new Date().toISOString().split('T')[0],
          tag: 'New',
        };
        return [newCust, ...prev];
      }
    });

    // Add Order & Sale Notification
    setOrders((prev) => [newOrder, ...prev]);

    setNotifications((prev) => [
      {
        id: `notif_${Date.now()}`,
        title: 'New Product Sale! 🎉',
        description: `${customerName} purchased ${targetProd.title} for ${targetProd.currency}${targetProd.price}.`,
        time: 'Just now',
        read: false,
        type: 'sale',
      },
      ...prev,
    ]);

    return newOrder;
  };

  // AI Chat Handler
  const sendAIMessage = async (text: string) => {
    const userMsg: AIChatMessage = {
      id: `msg_${Date.now()}`,
      sender: 'user',
      text,
      timestamp: 'Just now',
    };
    setAiMessages((prev) => [...prev, userMsg]);

    // Generate AI response
    const { CreatorCopilotEngine } = await import('../lib/ai/creatorCopilotEngine');
    const aiResp = await CreatorCopilotEngine.respondToChat(text, {
      revenue: profile.currentMonthlyRevenue,
      topProductTitle: products[0]?.title,
      followerCount: profile.connectedPlatforms.reduce((acc, p) => acc + p.followers, 0),
    });

    setAiMessages((prev) => [...prev, aiResp]);
  };

  const markNotificationsAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <CreatorContext.Provider
      value={{
        profile,
        products,
        content,
        customers,
        orders,
        pillars,
        tasks,
        notifications,
        aiMessages,
        updateProfile,
        addProduct,
        updateProduct,
        deleteProduct,
        addContent,
        updateContentStatus,
        deleteContent,
        toggleTask,
        addTask,
        processDemoCheckout,
        sendAIMessage,
        markNotificationsAsRead,
        commandPaletteOpen,
        setCommandPaletteOpen,
        copilotDrawerOpen,
        setCopilotDrawerOpen,
      }}
    >
      {children}
    </CreatorContext.Provider>
  );
};

export const useCreator = () => {
  const context = useContext(CreatorContext);
  if (!context) throw new Error('useCreator must be used within CreatorProvider');
  return context;
};
