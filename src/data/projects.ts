import type { FolderSheet } from '../components/ui/frosted-folder-lookbook';

export type ToolName =
  | 'Flutter'
  | 'Dart'
  | 'Firebase'
  | 'PHP'
  | 'MySQL'
  | 'HTML'
  | 'CSS'
  | 'Bootstrap'
  | 'JavaScript'
  | 'Laravel 11';

export interface PortfolioProject {
  id: 'prodify' | 'classcentral' | 'ecommerce' | 'x10sion' | 'payroll';
  title: string;
  tools: ToolName[];
  coverTools: string;
  tint: string;
  baseColor: string;
  photoBg: string;
  imageFit: 'cover' | 'contain';
  logoSrc?: string;
  monogram: string;
  description: string;
  linkUrl: string;
  linkLabel: string;
  /** Primary preview image displayed inside the 3D AMOLED phone showcase. */
  phonePreviewImage: string;
  /** Whether the phone screen should crop ('cover') or show full frame ('contain'). */
  phonePreviewFit: 'cover' | 'contain';
  /** Short 1-line label for the 3D AMOLED phone card. */
  phoneTag: string;
  sheets: FolderSheet[];
}

export const PORTFOLIO_PROJECTS: readonly PortfolioProject[] = [
  {
    id: 'prodify',
    title: 'Prodify',
    tools: ['Flutter', 'Dart', 'Firebase'],
    coverTools: 'Flutter · Dart · Firebase',
    tint: '#f97316',
    baseColor: '#1b1109',
    photoBg: '#1b1410',
    imageFit: 'cover',
    logoSrc: '/assets/prodify/logo.webp',
    monogram: 'P',
    description:
      'Prodify is a cross-platform Flutter productivity application designed to help students and professionals manage their daily workflow efficiently. It combines task management, habit tracking, study planning, Pomodoro focus sessions, analytics, and smart reminders into a single application.',
    linkUrl: 'https://github.com/bidhannath2001/prodify/releases/tag/v1.0.0',
    linkLabel: 'View GitHub Release (v1.0.0)',
    phonePreviewImage: '/assets/prodify/sheet-dashboard.svg',
    phonePreviewFit: 'contain',
    phoneTag: 'PRODUCTIVITY APP',
    sheets: [
      {
        image: '/assets/prodify/sheet-dashboard.svg',
        alt: 'Prodify Dashboard preview slot',
        code: 'Slot 01',
        title: 'Dashboard',
        detail: 'Daily overview',
      },
      {
        image: '/assets/prodify/sheet-tasks.svg',
        alt: 'Prodify Tasks and Habits preview slot',
        code: 'Slot 02',
        title: 'Tasks & Habits',
        detail: 'Smart reminders',
      },
      {
        image: '/assets/prodify/sheet-pomodoro.svg',
        alt: 'Prodify Pomodoro Focus preview slot',
        code: 'Slot 03',
        title: 'Pomodoro',
        detail: 'Focus timer',
      },
      {
        image: '/assets/prodify/sheet-analytics.svg',
        alt: 'Prodify Analytics preview slot',
        code: 'Slot 04',
        title: 'Analytics',
        detail: 'Weekly progress',
      },
    ],
  },
  {
    id: 'classcentral',
    title: 'ClassCentral',
    tools: ['Flutter', 'Dart', 'Firebase'],
    coverTools: 'Flutter · Dart · Firebase',
    tint: '#2f9e59',
    baseColor: '#0b1810',
    photoBg: '#f5f4f0',
    imageFit: 'contain',
    monogram: 'C',
    description:
      'Developed a cross-platform group study app with real-time chat, collaboration features, authentication, and backend integration, focusing on smooth UI and user experience.',
    linkUrl: 'https://github.com/bidhannath2001/MAD_Project/tree/master',
    linkLabel: 'View GitHub Repository',
    phonePreviewImage: '/assets/classcentral/4.webp',
    phonePreviewFit: 'contain',
    phoneTag: 'GROUP STUDY APP',
    sheets: [
      {
        image: '/assets/classcentral/1.webp',
        alt: 'ClassCentral Login Screen screenshot',
        code: '01',
        title: 'Login',
        detail: 'Authentication',
      },
      {
        image: '/assets/classcentral/4.webp',
        alt: 'ClassCentral Home Page screenshot',
        code: '02',
        title: 'Home Page',
        detail: 'Study groups',
      },
      {
        image: '/assets/classcentral/5.webp',
        alt: 'ClassCentral Create New Group screenshot',
        code: '03',
        title: 'New Group',
        detail: 'Group creation',
      },
      {
        image: '/assets/classcentral/8.webp',
        alt: 'ClassCentral Group Chat screenshot',
        code: '04',
        title: 'Group Chat',
        detail: 'Real-time chat',
      },
    ],
  },
  {
    id: 'ecommerce',
    title: 'E-commerce',
    tools: ['PHP', 'MySQL', 'HTML', 'Bootstrap', 'JavaScript'],
    coverTools: 'PHP · MySQL · HTML · Bootstrap · JS',
    tint: '#0284c7',
    baseColor: '#081520',
    photoBg: '#0b1721',
    imageFit: 'cover',
    logoSrc: '/assets/ecommerce/x10sion.webp',
    monogram: 'E',
    description:
      'Developed a full-stack e-commerce web application using PHP and MySQL with secure authentication, role-based access, and a responsive UI. Implemented product management, shopping cart, order processing, and user reviews.',
    linkUrl: 'https://github.com/bidhannath2001/Ecommerce_project',
    linkLabel: 'View GitHub Repository',
    phonePreviewImage: '/assets/ecommerce/sheet-catalog.svg',
    phonePreviewFit: 'contain',
    phoneTag: 'FULL-STACK STORE',
    sheets: [
      {
        image: '/assets/ecommerce/sheet-catalog.svg',
        alt: 'E-commerce Store Catalog preview slot',
        code: 'Slot 01',
        title: 'Store Catalog',
        detail: 'PHP & MySQL',
      },
      {
        image: '/assets/ecommerce/sheet-cart.svg',
        alt: 'E-commerce Shopping Cart preview slot',
        code: 'Slot 02',
        title: 'Shopping Cart',
        detail: 'Order processing',
      },
      {
        image: '/assets/ecommerce/sheet-admin.svg',
        alt: 'E-commerce Admin & Orders preview slot',
        code: 'Slot 03',
        title: 'Admin Panel',
        detail: 'Role-based access',
      },
      {
        image: '/assets/ecommerce/sheet-reviews.svg',
        alt: 'E-commerce Auth & Reviews preview slot',
        code: 'Slot 04',
        title: 'Auth & Reviews',
        detail: 'Customer feedback',
      },
    ],
  },
  {
    id: 'x10sion',
    title: 'E-Commerce (x10sion)',
    tools: ['HTML', 'CSS', 'JavaScript'],
    coverTools: 'HTML · CSS · JavaScript',
    tint: '#0d9488',
    baseColor: '#071816',
    photoBg: '#f4f6f6',
    imageFit: 'contain',
    logoSrc: '/assets/ecommerce/x10sion.webp',
    monogram: 'X',
    description:
      'Built a modern e-commerce website with shopping cart functionality and an admin dashboard for product and order management. This was my first university project, focused on learning full-stack development and real-world web application structure.',
    linkUrl: 'https://bidhannath2001.github.io/IP_Final_Project/',
    linkLabel: 'Visit Live Website',
    phonePreviewImage: '/assets/x10sion/shot-1-home.webp',
    phonePreviewFit: 'contain',
    phoneTag: 'LIVE WEB STORE',
    sheets: [
      {
        image: '/assets/x10sion/shot-1-home.webp',
        alt: 'x10sion live homepage screenshot',
        code: '01',
        title: 'Home Page',
        detail: 'Hero & deals',
      },
      {
        image: '/assets/x10sion/shot-2-products.webp',
        alt: 'x10sion live product grid screenshot',
        code: '02',
        title: 'Products',
        detail: 'Categories & grid',
      },
      {
        image: '/assets/x10sion/shot-3-shop.webp',
        alt: 'x10sion live shop page screenshot',
        code: '03',
        title: 'Shop',
        detail: 'Full catalog',
      },
      {
        image: '/assets/x10sion/shot-4-page.webp',
        alt: 'x10sion live about page screenshot',
        code: '04',
        title: 'About',
        detail: 'Team & info',
      },
    ],
  },
  {
    id: 'payroll',
    title: 'Payroll Management',
    tools: ['Laravel 11', 'MySQL', 'HTML', 'Bootstrap', 'JavaScript'],
    coverTools: 'Laravel 11 · MySQL · HTML · Bootstrap · JS',
    tint: '#e11d48',
    baseColor: '#1d0b10',
    photoBg: '#1d0d11',
    imageFit: 'cover',
    monogram: 'P',
    description:
      'Developed a full-stack Payroll Management System using Laravel 11 and MySQL to automate employee salary processing and management. Implemented employee records, salary calculation, attendance tracking, and role-based access control.',
    linkUrl: 'https://github.com/bidhannath2001/payroll_system',
    linkLabel: 'View GitHub Repository',
    phonePreviewImage: '/assets/payroll/sheet-dashboard.svg',
    phonePreviewFit: 'contain',
    phoneTag: 'LARAVEL 11 SYSTEM',
    sheets: [
      {
        image: '/assets/payroll/sheet-dashboard.svg',
        alt: 'Payroll Dashboard preview slot',
        code: 'Slot 01',
        title: 'Dashboard',
        detail: 'Monthly overview',
      },
      {
        image: '/assets/payroll/sheet-employees.svg',
        alt: 'Payroll Employee Records preview slot',
        code: 'Slot 02',
        title: 'Employees',
        detail: 'Records & RBAC',
      },
      {
        image: '/assets/payroll/sheet-attendance.svg',
        alt: 'Payroll Attendance Tracking preview slot',
        code: 'Slot 03',
        title: 'Attendance',
        detail: 'Daily tracking',
      },
      {
        image: '/assets/payroll/sheet-salary.svg',
        alt: 'Payroll Salary Processing preview slot',
        code: 'Slot 04',
        title: 'Salary Slip',
        detail: 'Auto calculation',
      },
    ],
  },
  
];
