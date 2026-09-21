import type { AIChatMessage } from '../../types';

export interface GeneratedProductIdea {
  title: string;
  type: 'ebook' | 'template' | 'course' | 'preset' | 'service';
  suggestedPrice: number;
  description: string;
  salesCopy: string;
  features: string[];
  faqs: { question: string; answer: string }[];
  launchPlan: string[];
}

export interface GeneratedCarousel {
  title: string;
  slides: { slideNumber: number; headline: string; bodyText: string; visualTip: string }[];
  caption: string;
  hashtags: string[];
}

export class CreatorCopilotEngine {
  // Generate Carousel Structure
  static async generateCarousel(topic: string): Promise<GeneratedCarousel> {
    await new Promise((r) => setTimeout(r, 600)); // AI inference simulation
    const cleanedTopic = topic.trim() || 'Python Productivity & Automation';

    return {
      title: `5 Key Secrets to Mastering ${cleanedTopic}`,
      slides: [
        {
          slideNumber: 1,
          headline: `5 Game-Changing Secrets for ${cleanedTopic}`,
          bodyText: 'Swipe left to transform your workflow today! 👉',
          visualTip: 'Use high-contrast bold dark typography with glowing accent pill',
        },
        {
          slideNumber: 2,
          headline: '1. Automate the Repetitive 80%',
          bodyText: 'Stop manually copy-pasting code or assets. Build standard script routines for every daily task.',
          visualTip: 'Show code comparison diff preview card',
        },
        {
          slideNumber: 3,
          headline: '2. Focus on Asset Leverage',
          bodyText: 'Every line of code or design file should be packaged into a reusable component or template.',
          visualTip: 'Show component matrix icon grid',
        },
        {
          slideNumber: 4,
          headline: '3. Build in Public for Instant Feedback',
          bodyText: 'Share your progress daily on X & LinkedIn. Your audience validates your product before you build it.',
          visualTip: 'Show social stats counter card',
        },
        {
          slideNumber: 5,
          headline: '4. Turn Knowledge into Revenue',
          bodyText: 'Package your solution into a simple downloadable guide or template.',
          visualTip: 'Show product preview mockup card',
        },
        {
          slideNumber: 6,
          headline: 'Ready to Level Up Your Workflow?',
          bodyText: 'Save this post 🔖 and click the link in bio to download the complete toolkit!',
          visualTip: 'Call to action badge with store link button',
        },
      ],
      caption: `🚀 Transform your output with these 5 practical strategies for ${cleanedTopic}!\n\nWhich slide hit home for you? Drop a comment below! 👇\n\n#CreatorOS #BuildInPublic #Productivity #DeveloperLife #TechCreator`,
      hashtags: ['#CreatorOS', '#BuildInPublic', '#TechCreator', '#Productivity'],
    };
  }

  // Generate Digital Product Outline & Sales Copy
  static async generateProductIdea(prompt: string): Promise<GeneratedProductIdea> {
    await new Promise((r) => setTimeout(r, 800));
    const topic = prompt.trim() || 'Beginner Python Study Guide';

    return {
      title: `${topic} Master Blueprint`,
      type: 'ebook',
      suggestedPrice: 999,
      description: `A complete, zero-fluff starter pack and practical guide to mastering ${topic} with battle-tested templates.`,
      salesCopy: `Are you tired of endless tutorials that don't lead to real results? The ${topic} Master Blueprint delivers immediate, actionable assets you can use today!`,
      features: [
        'Complete PDF Guide & Interactive Cheat Sheets',
        '10+ Ready-to-use Code/Design Templates',
        'Step-by-step Video Walkthrough (45 mins)',
        'Exclusive Creator OS Community Discord Access',
      ],
      faqs: [
        { question: 'Who is this for?', answer: 'Anyone looking to level up their skills with structured, real-world templates.' },
        { question: 'How do I access the files?', answer: 'Instant direct download link delivered immediately after checkout.' },
      ],
      launchPlan: [
        'Day 1: Tease topic on Twitter/X with a poll',
        'Day 2: Share behind-the-scenes creation reel on Instagram',
        'Day 3: Publish high-value carousel breakdown',
        'Day 4: Launch day discount to newsletter subscribers',
      ],
    };
  }

  // Natural Language Creator Copilot Query Engine
  static async respondToChat(
    userMessage: string,
    context: { revenue: number; topProductTitle?: string; followerCount?: number }
  ): Promise<AIChatMessage> {
    await new Promise((r) => setTimeout(r, 700));
    const msg = userMessage.toLowerCase();

    if (msg.includes('idea') || msg.includes('post') || msg.includes('content')) {
      return {
        id: `msg-${Date.now()}`,
        sender: 'copilot',
        text: `Based on your audience analytics, tutorial content around technical automation receives **37% more saves** than standard posts. Here are 3 high-impact content hooks:\n\n1. *"5 Python automation scripts I wish I knew 2 years ago"* (Carousel)\n2. *"Why 90% of developers fail to monetize their knowledge (and how to fix it)"* (LinkedIn Post)\n3. *"How I saved 10 hours a week with 1 script"* (Short Video)`,
        timestamp: 'Just now',
        actionCard: {
          type: 'create_content',
          title: 'Generate Instagram Carousel',
          description: 'Create a 6-slide carousel for "5 Python automation scripts"',
          buttonText: 'Open Create Studio',
          targetRoute: '/app/create',
        },
      };
    }

    if (msg.includes('product') || msg.includes('sell') || msg.includes('monetize')) {
      return {
        id: `msg-${Date.now()}`,
        sender: 'copilot',
        text: `Your current top seller is **${context.topProductTitle || 'Python Productivity Toolkit'}**. To reach your target goal, I recommend bundling your top guide with a 1:1 consultation service or launching a lightweight Notion template pack.`,
        timestamp: 'Just now',
        actionCard: {
          type: 'create_product',
          title: 'Generate AI Digital Product',
          description: 'Build sales copy and outline for your next digital download.',
          buttonText: 'Build Product Now',
          targetRoute: '/app/products',
        },
      };
    }

    if (msg.includes('revenue') || msg.includes('drop') || msg.includes('sales')) {
      return {
        id: `msg-${Date.now()}`,
        sender: 'copilot',
        text: `Looking at your revenue trajectory (currently ₹${context.revenue.toLocaleString()}), 65% of sales originate from your Instagram link-in-bio storefront visits. Adding a scarcity discount code or newsletter welcome discount could boost storefront conversion by 18-24%.`,
        timestamp: 'Just now',
        actionCard: {
          type: 'view_analytics',
          title: 'Inspect Revenue Intelligence',
          description: 'View traffic sources and storefront conversion breakdown.',
          buttonText: 'View Revenue Insights',
          targetRoute: '/app/revenue',
        },
      };
    }

    return {
      id: `msg-${Date.now()}`,
      sender: 'copilot',
      text: `I've analyzed your request! As your Creator Business OS, I can auto-generate social carousels, outline digital products, write high-converting captions, or analyze your store conversion funnel. What would you like to build next?`,
      timestamp: 'Just now',
      actionCard: {
        type: 'create_content',
        title: 'Create Content Series',
        description: 'Generate 5 posts focused on your top-performing pillar.',
        buttonText: 'Open Create Studio',
        targetRoute: '/app/create',
      },
    };
  }
}
