// Featured (Top 3 — Get big alternating sections)
export const FEATURED_FEATURES = [
  {
    id: 'chat-ordering',
    number: '01',
    icon: 'MessageSquare',
    tagline: 'ORDERS',
    title: 'Chat-Based Ordering',
    subtitle: 'Turn everyday conversations into organized orders',
    description:
      'Let customers place orders through familiar conversations, while your team keeps incoming requests organized in Groovia.',
    benefits: [
      'Keep customer requests organized in one place',
      'Review and confirm orders with your team',
      'Keep customers updated on their requests',
      'Use familiar channels to connect with customers',
    ],
    color: 'primary',
  },
  {
    id: 'inventory',
    number: '02',
    icon: 'Package',
    tagline: 'PRODUCTS',
    title: 'Inventory Management',
    subtitle: 'Keep your product information current',
    description:
      'Keep product and stock information organized as your business changes.',
    benefits: [
      'Review product availability',
      'Update product details',
      'Keep stock information together',
    ],
    color: 'primary',
  },
  {
    id: 'payments',
    number: '03',
    icon: 'CreditCard',
    tagline: 'PAYMENT RECORDS',
    title: 'Keep Payment Details Organized',
    subtitle: 'Payment stays between each shop and its customer',
    description:
      'Keep payment details with each order. Customers pay the shop directly.',
    benefits: [
      'Keep order and payment details together',
      'Record the agreed payment method',
      'Keep invoice information organized',
    ],
    color: 'primary',
  },
];

// Grouped features
export const FEATURE_CATEGORIES = [
  {
    id: 'orders-catalog',
    name: 'Orders & Catalog',
    icon: 'ShoppingBag',
    description: 'Manage what you sell and how orders come in',
    features: [
      {
        icon: 'BookOpen',
        title: 'Product Catalog',
        description: 'Beautiful digital storefront with categories, photos, prices, and descriptions. Add unlimited products.',
        benefits: [
          'Unlimited products & categories',
          'Multiple photos per product',
          'Bulk upload via Excel',
          'Custom pricing per customer group',
        ],
      },
      {
        icon: 'ClipboardList',
        title: 'Order Management',
        description: 'View, accept, and manage all incoming orders from a single, intuitive dashboard with real-time status.',
        benefits: [
          'Single dashboard for all orders',
          'One-click order acceptance',
          'Order status tracking',
          'Print or share receipts instantly',
        ],
      },
    ],
  },
   {
    id: 'operations',
    name: 'Operations',
    icon: 'Settings',
    description: 'Streamline your daily business operations',
    features: [
      {
        icon: 'Users',
        title: 'Multi-User Access',
        description: 'Give your team access to the tools they need to help run your business.',
        benefits: [
          'Bring your team into one workspace',
          'Support day-to-day collaboration',
        ],
      },
      {
        icon: 'Bell',
        title: 'Smart Notifications',
        description: 'Get notified for new orders, low stock, payment confirmations, and more via SMS, email, or push.',
        benefits: [
          'Instant new order alerts',
          'Low stock warnings',
          'Payment confirmations',
          'Custom notification rules',
        ],
      },
    ],
  },
  {
    id: 'customer-growth',
    name: 'Customer Growth',
    icon: 'Heart',
    description: 'Build lasting relationships with your customers',
    features: [
      {
        icon: 'UserCircle',
        title: 'Customer Management',
        description: 'Complete customer profiles with order history, preferences, and contact information — all in one place.',
        benefits: [
          'Complete customer profiles',
          'Order history & preferences',
          'Customer segmentation',
          'Birthday & anniversary reminders',
        ],
      },
      {
        icon: 'Megaphone',
        title: 'Marketing Campaigns',
        description: 'Reach your customers with targeted campaigns. Send promotional messages, seasonal offers, and updates.',
        benefits: [
          'Bulk campaign broadcasts',
          'Customer segmentation targeting',
          'Campaign performance tracking',
          'Scheduled campaigns',
        ],
      },
      {
        icon: 'Tag',
        title: 'Discounts & Coupons',
        description: 'Create custom discount codes, percentage offers, or flat discounts to boost sales during any season.',
        benefits: [
          'Percentage or flat discounts',
          'Custom coupon codes',
          'Time-limited offers',
          'Minimum order value rules',
        ],
      },
      {
        icon: 'Gift',
        title: 'Loyalty Programs',
        description: 'Reward your loyal customers with points, cashback, or exclusive discounts to keep them coming back.',
        benefits: [
          'Points-based rewards',
          'Cashback programs',
          'Tier-based loyalty (Silver, Gold, Platinum)',
          'Referral rewards',
        ],
      },
    ],
  },
  {
    id: 'insights',
    name: 'Analytics & Insights',
    icon: 'BarChart3',
    description: 'Make smarter decisions with data-driven insights',
    features: [
      {
        icon: 'BarChart3',
        title: 'Analytics Dashboard',
        description: 'Beautiful, easy-to-understand analytics showing your sales, top products, peak hours, and more.',
        benefits: [
          'Real-time sales tracking',
          'Top-selling products',
          'Peak hour analysis',
          'Customer behavior insights',
        ],
      },
      {
        icon: 'FileBarChart',
        title: 'Custom Reports',
        description: 'Generate detailed reports on sales, inventory, customers, and finances. Export as PDF or Excel.',
        benefits: [
          'Sales reports (daily/weekly/monthly)',
          'Inventory reports',
          'Customer purchase reports',
          'Export to PDF & Excel',
        ],
      },
      {
        icon: 'Lightbulb',
        title: 'Business Insights',
        description: 'AI-powered insights and recommendations to help you spot trends and grow your business faster.',
        benefits: [
          'Trend analysis & predictions',
          'Growth opportunity alerts',
          'Product recommendations',
          'Powered by advanced analytics tools',
        ],
      },
    ],
  },
];

// Comparison Table: Groovia vs Traditional Methods
export const COMPARISON_DATA = [
  {
    feature: 'Order Management',
    traditional: 'Orders lost in phone calls, WhatsApp chats, and paper notes',
    groovia: 'All orders in one dashboard, auto-organized',
  },
  {
    feature: 'Inventory Tracking',
    traditional: 'Manual counts, frequent stockouts',
    groovia: 'Real-time updates with low-stock alerts',
  },
  {
    feature: 'Payment Options',
    traditional: 'Cash-only or complicated payment setup',
    groovia: 'UPI + Cards + COD, all built-in',
  },
  {
    feature: 'Customer Data',
    traditional: 'No customer records, no repeat business tools',
    groovia: 'Complete customer profiles + loyalty programs',
  },
  {
    feature: 'Business Insights',
    traditional: 'No idea what\'s selling or when',
    groovia: 'Real-time analytics & AI-powered insights',
  },
  {
    feature: 'Time on Admin Tasks',
    traditional: 'Time spent on manual admin tasks',
    groovia: '15+ hours saved every week',
  },
  {
    feature: 'Marketing to Customers',
    traditional: 'No system to reach past customers',
    groovia: 'Targeted campaigns to entire customer base',
  },
  {
    feature: 'GST Compliance',
    traditional: 'Manual invoicing, error-prone',
    groovia: 'Auto-generated GST-compliant invoices',
  },
  {
    feature: 'Revenue Growth',
    traditional: 'Stagnant, losing to delivery apps',
    groovia: 'Clearer visibility into sales trends',
  },
];
