// Section 3: Problem pain points
export const PAIN_POINTS = [
  {
    icon: 'FileX',
    title: 'Manual bookkeeping is eating your time',
    description:
      'Handwritten ledgers, missed invoices, forgotten khata entries. You spend more time on paperwork than serving customers.',
  },
  {
    icon: 'TrendingDown',
    title: 'Delivery apps can take a large share of each order',
    description:
      'Every time an order comes through an aggregator, you lose a huge chunk. And you never own that customer relationship.',
  },
  {
    icon: 'PackageX',
    title: "You have no idea what's selling",
    description:
      "Stock runs out without warning. Slow-moving items pile up. You're running your business on gut feeling, not data.",
  },
];

// Section 4: Why Groovia (Interactive Tabs)
export const WHY_GROOVIA_TABS = [
  {
    id: 'simple',
    icon: 'Sparkles',
    label: 'Simple',
    title: 'Simple. No tech skills needed.',
    description:
      'If you can use a smartphone, you can run Groovia. Set up your entire shop in 30 minutes. Learn the basics in an afternoon. Master it in a week.',
    features: [
      'Onboarding in under 30 minutes',
      'Guided tutorials in English & Hindi',
      'Free training from our team',
      'Simple language, no jargon',
    ],
  },
  {
    id: 'unified',
    icon: 'Layers',
    label: 'All-in-One',
    title: 'Everything in one place.',
    description:
      'Orders, inventory, payments, delivery, customers, and marketing — no more juggling notebooks, WhatsApp chats, Excel sheets, and calculator apps.',
    features: [
      'Single dashboard for everything',
      'Real-time sync across features',
      'One login, one workflow',
      'Works on any device',
    ],
  },
  {
    id: 'familiar',
    icon: 'MessageCircle',
    label: 'Familiar',
    title: 'Works with the apps you already use.',
    description:
      'Your customers order the way they always have — through familiar chat conversations. You just get to manage everything much better.',
    features: [
      'Chat-first ordering flow',
      'No new apps for customers',
      'Integrates with existing tools',
      'Zero learning curve for buyers',
    ],
  },
];

// Section 5: Features (Horizontal Scroll)
export const FEATURES_SHOWCASE = [
  {
    icon: 'MessageSquareText',
    title: 'Incoming order requests',
    description: 'Review customer requests and their details in one dashboard.',
    color: 'primary',
    href: '/features#orders',
  },
  {
    icon: 'Package',
    title: 'Product details',
    description: 'Keep your product information current as your shop changes.',
    color: 'primary',
    href: '/features#products',
  },
  {
    icon: 'Store',
    title: 'Shareable storefront',
    description: 'Give customers a link where they can browse your shop and send a request.',
    color: 'primary',
    href: '/features#storefront',
  },
];

// Section 8: How It Works
export const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Set up your storefront',
    subtitle: 'Add your shop details and products',
    icon: 'Store',
    what_you_do: [
      'Add your business details',
      'Add the products you want to show',
    ],
    what_you_get: [
      'An online storefront',
      'A link to share with customers',
    ],
  },
  {
    step: '02',
    title: 'Share your shop link',
    subtitle: 'Help customers find your storefront',
    icon: 'Share2',
    what_you_do: [
      'Share your storefront with customers',
      'Send the link to your customers',
    ],
    what_you_get: [
      'Customers can browse and send an order request',
      'Customers do not need another app',
    ],
  },
  {
    step: '03',
    title: 'Review incoming requests',
    subtitle: 'Keep order details together',
    icon: 'LayoutDashboard',
    what_you_do: [
      'Review incoming requests',
      'Review the requested items and customer details',
    ],
    what_you_get: [
      'Orders and key details in one place',
      'A dashboard for incoming requests',
    ],
  },
];

// Section 9: Comparison Table (Before/After)
export const COMPARISON_ROWS = [
  {
    category: 'Order Management',
    without: 'Orders scattered across chats, phone calls & paper',
    with: 'All orders in one dashboard, auto-organized',
  },
  {
    category: 'Inventory Tracking',
    without: 'Manual stock counts, frequent stockouts',
    with: 'Real-time tracking with auto-reorder alerts',
  },
  {
    category: 'Payment Collection',
    without: 'Cash only, no invoices, no GST tracking',
    with: 'UPI, cards, COD + auto GST invoicing',
  },
  {
    category: 'Delivery',
    without: 'No system for delivery zones or agent tracking',
    with: 'Zone-based delivery, live agent tracking',
  },
  {
    category: 'Customer Data',
    without: 'Customer info lost in messages, no repeat business tools',
    with: 'Complete customer profiles + loyalty programs',
  },
  {
    category: 'Business Insights',
    without: 'No idea what sells, when, or to whom',
    with: 'Real-time analytics & AI-powered insights',
  },
  {
    category: 'Time Investment',
    without: 'Too much time spent on admin tasks',
    with: 'Less time on repetitive work',
  },
  {
    category: 'Revenue Impact',
    without: 'Stagnant sales, losing to delivery apps',
    with: 'More visibility into sales and customer trends',
  },
];

// Section 11: FAQs
export const HOME_FAQS = [
  {
    question: 'Do my customers need to download any new app?',
    answer:
      'Customers can browse your storefront from a link without installing another app.',
  },
  {
    question: 'What can I see in a demo?',
    answer:
      'You can ask our team to walk you through the storefront, product details, and incoming order workflow.',
  },
  {
    question: 'Which businesses is Groovia for?',
    answer:
      'Groovia is built for local businesses. Contact the team to discuss your shop and the workflows you need.',
  },
  {
    question: 'How can I learn whether Groovia fits my shop?',
    answer:
      'Request a demo and tell us about your business. The team can show you the product and answer your questions.',
  },
];
