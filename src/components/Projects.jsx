import React, { useState, useRef, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Github,
  ArrowUpRight,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  CheckCircle2,
  Layers,
  Smartphone,
  Monitor,
  Globe,
  ChevronDown,
  Apple,
  AppWindow,
  Terminal,
  Sun,
  Moon,
  Languages,
  Server,
  Palette,
} from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import work360AttendanceReports from "@/assets/work360_attendance_reports.jpg";
import work360AttendanceHistory from "@/assets/work360_attendance_history.jpg";
import work360Performance from "@/assets/work360_performance.jpg";
import work360TeamBoard from "@/assets/work360_team_board.jpg";
import work360Login from "@/assets/work360_login.jpg";
import bellokeyDashboard from "@/assets/bellokey_dashboard.jpg";
import bellokeyProperties from "@/assets/bellokey_properties.jpg";
import bellokeyPricingCalendar from "@/assets/bellokey_pricing_calendar.jpg";
import bellokeyTeamPerformance from "@/assets/bellokey_team_performance.jpg";
import bellokeyMarketing from "@/assets/bellokey_marketing.jpg";
import bellokeyLiveTours from "@/assets/bellokey_live_tours.jpg";
import bellokeyBilling from "@/assets/bellokey_billing.jpg";
import bellokeyAdminDashboard from "@/assets/bellokey_admin_dashboard.jpg";
import bellokeyAdminAppAnalytics from "@/assets/bellokey_admin_app_analytics.jpg";
import bellokeyAdminChatAnalytics from "@/assets/bellokey_admin_chat_analytics.jpg";
import bellokeyAdminUsers from "@/assets/bellokey_admin_users.jpg";
import bellokeyAdminSubscriptions from "@/assets/bellokey_admin_subscriptions.jpg";
import bellokeyAdminReports from "@/assets/bellokey_admin_reports.jpg";
import dairyAdminLogin from "@/assets/dairy_admin_login.jpg";
import dairyAdminDashboard from "@/assets/dairy_admin_dashboard.jpg";
import dairyAdminRiders from "@/assets/dairy_admin_riders.jpg";
import dairyAdminProducts from "@/assets/dairy_admin_products.jpg";
import dairyAdminReports from "@/assets/dairy_admin_reports.jpg";
import dairyAdminSettings from "@/assets/dairy_admin_settings.jpg";
import dairyAdminDashboardHi from "@/assets/dairy_admin_dashboard_hi.jpg";
import ImageGalleryModal from "@/components/ui/ImageGalleryModal";

// Videos only load and play while they are on screen (saves data and keeps scrolling smooth).
const playWhenVisible = (el) => {
  if (!el || el.__observed) return;
  el.__observed = true;
  el.muted = true;
  const io = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) el.play?.().catch(() => {});
      else el.pause?.();
    },
    { threshold: 0.25 }
  );
  io.observe(el);
};

const PlayStoreIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z" />
  </svg>
);

const AppStoreIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.08-.52 2.72-1.3z" />
  </svg>
);

const getMediaMeta = (item) => {
  if (item && typeof item === "object") {
    return {
      src: item.src,
      poster: item.poster,
      isVideo: item.type === "video",
    };
  }
  return { src: item, poster: undefined, isVideo: false };
};

export const projects = [
  {
    title: "Bellokey",
    subtitle: "AI-Powered Real Estate Super-App · Dubai & Global",
    category: "AI & PropTech",
    liveStore: true,
    developer: "THC FZE",
    icon: "/images/bellokey_icon.jpg",
    badge: "AI Super-App",
    description:
      "An AI-powered real estate super-app for buyers, renters, agents, and property investors across 10 languages with full Arabic RTL support. Features 'Ask Bello' conversational AI search, AI property valuation & ROI analysis, Voice-to-Listing for agents, heat maps, polygon area search, and in-app voice & video calls.",
    features: [
      "Ask Bello Conversational AI Search",
      "AI Valuation, Fraud Risk & Net ROI",
      "Voice-to-Listing for Real Estate Agents",
      "Polygon Map Search & Price Heatmaps",
      "In-App Voice/Video Calls & Scheduling",
      "10 Languages with Full Arabic RTL",
    ],
    technologies: [
      "Flutter",
      "Dart",
      "Conversational AI",
      "BLoC",
      "Google Maps",
      "WebRTC",
      "Firebase",
      "REST API",
    ],
    images: [
      "/images/bellokey_3.jpg",
      "/images/bellokey_5.jpg",
      "/images/bellokey_4.jpg",
      "/images/bellokey_6.jpg",
      "/images/bellokey_7.jpg",
      "/images/bellokey_1.jpg",
      "/images/bellokey_2.jpg",
      "/images/bellokey_8.jpg",
    ],
    links: [
      {
        label: "Play Store",
        type: "play",
        url: "https://play.google.com/store/apps/details?id=com.thcfze.bellokey&hl=en_IN",
      },
      {
        label: "App Store",
        type: "apple",
        url: "https://apps.apple.com/in/app/bellokey/id6759926827",
      },
    ],
    githubUrl: null,
    accent: "#8b5cf6",
    accentSecondary: "#ec4899",
    accentMuted: "rgba(139,92,246,0.14)",
  },
  {
    title: "Blingram",
    subtitle: "Live Streaming, Social Media & Creator Monetization",
    category: "Social & Media",
    liveStore: true,
    developer: "THC FZE",
    icon: "/images/blingram_icon.jpg",
    badge: "5.0 ★ Rated",
    description:
      "Creator-first social networking platform combining broadcast-quality live streaming, virtual gifting monetization, 24-hour disappearing stories, unlimited group chats, and crystal-clear HD video & voice calls with real-time AR filters and creator analytics.",
    features: [
      "HD Live Streaming & Stream Overlays",
      "Animated Virtual Gifting & Creator Earnings",
      "Crystal-Clear HD Video & Voice Calls",
      "24-Hour Stories with Filters & Stickers",
      "Unlimited Group Chats & Voice Notes",
      "Live Creator Analytics & Multi-Device Sync",
    ],
    technologies: [
      "Flutter",
      "Dart",
      "Live Streaming",
      "WebRTC",
      "WebSockets",
      "BLoC",
      "Firebase",
      "In-App Purchases",
    ],
    images: [
      {
        type: "video",
        src: "/images/blingram_video_1.mp4",
        poster: "/images/blingram_video_1_poster.jpg",
      },
      {
        type: "video",
        src: "/images/blingram_video_2.mp4",
        poster: "/images/blingram_video_2_poster.jpg",
      },
      "/images/blingram_8.jpg",
      "/images/blingram_9.jpg",
      "/images/blingram_10.jpg",
      "/images/blingram_11.jpg",
      "/images/blingram_12.jpg",
      "/images/blingram_1.jpg",
      "/images/blingram_2.jpg",
      "/images/blingram_3.jpg",
      "/images/blingram_4.jpg",
      "/images/blingram_5.jpg",
      "/images/blingram_6.jpg",
      "/images/blingram_7.jpg",
    ],
    links: [
      {
        label: "Play Store",
        type: "play",
        url: "https://play.google.com/store/apps/details?id=com.thcfze.blingram&hl=en_IN",
      },
      {
        label: "App Store",
        type: "apple",
        url: "https://apps.apple.com/in/app/blingram/id6753362321",
      },
    ],
    githubUrl: null,
    accent: "#10b981",
    accentSecondary: "#eab308",
    accentMuted: "rgba(16,185,129,0.14)",
  },
  {
    title: "KoboTrade",
    subtitle: "International Payments · Canada → Nigeria",
    category: "FinTech",
    liveStore: true,
    developer: "Kobotrade Inc",
    icon: "/images/kobotrade_icon.jpg",
    badge: "FINTRAC Regulated",
    description:
      "Cross-platform mobile app enabling international wallet-based payments. Integrated Paga payment gateway with push notifications, biometric auth, KYC verification, and WebSocket real-time updates.",
    features: [
      "Multi-Currency CAD & NGN Wallets",
      "Real-Time Exchange Rates & Transfers",
      "Biometric Security & KYC Verification",
      "Instant Beneficiary Management",
    ],
    technologies: ["Flutter", "Dart", "Firebase", "REST API", "Provider", "WebSockets"],
    images: [
      "/images/kobotrade_1.webp",
      "/images/kobotrade_2.webp",
      "/images/kobotrade_3.webp",
      "/images/kobotrade_4.webp",
      "/images/kobotrade_5.webp",
      "/images/kobotrade_6.webp",
      "/images/kobotrade_7.webp",
    ],
    links: [
      {
        label: "Play Store",
        type: "play",
        url: "https://play.google.com/store/apps/details?id=com.org.KoboTrade&hl=en_IN",
      },
      {
        label: "App Store",
        type: "apple",
        url: "https://apps.apple.com/us/app/kobotrade/id6448278099",
      },
    ],
    githubUrl: null,
    accent: "#3b82f6",
    accentSecondary: "#06b6d4",
    accentMuted: "rgba(59,130,246,0.14)",
  },
  {
    title: "SomRemit",
    subtitle: "Cross-Border Remittance · Europe → Asia",
    category: "FinTech",
    liveStore: true,
    developer: "Well Remit LTD",
    icon: "/images/somremit_icon.jpg",
    badge: "UK Registered",
    description:
      "Multi-currency remittance platform supporting transfers across European and Asian corridors. Integrated Payceler, Google Pay, and Apple Pay with Sumsub KYC biometric validation.",
    features: [
      "Google Pay & Apple Pay Integration",
      "Sumsub KYC Biometric Verification",
      "Live Transfer Tracking & Notifications",
      "Referral Bonus & Multi-Corridor Support",
    ],
    technologies: ["Flutter", "Dart", "BLoC", "GetX", "REST API", "Apple/Google Pay"],
    images: [
      "/images/somremit_1.webp",
      "/images/somremit_2.webp",
      "/images/somremit_3.webp",
      "/images/somremit_4.webp",
      "/images/somremit_5.webp",
    ],
    links: [
      {
        label: "Play Store",
        type: "play",
        url: "https://play.google.com/store/apps/details?id=com.org.Somremit&hl=en_IN",
      },
      {
        label: "App Store",
        type: "apple",
        url: "https://apps.apple.com/us/app/somremit/id6677023765",
      },
    ],
    githubUrl: null,
    accent: "#06b6d4",
    accentSecondary: "#3b82f6",
    accentMuted: "rgba(6,182,212,0.14)",
  },
  {
    title: "Vatsalya",
    subtitle: "Farm-Fresh Dairy Delivery · Milk, Ghee & Chhaas",
    category: "E-Commerce",
    liveStore: true,
    developer: "Vatsalya Farm",
    icon: "/images/vatsalya_icon.jpg",
    badge: "5.0 ★ Rated",
    description:
      "A farm-to-doorstep dairy ordering app for Vatsalya Farm, letting customers order fresh buffalo and cow milk, chhaas, and traditionally-made ghee for home delivery. Built with a calendar-based delivery scheduler, flexible per-product subscriptions, and a clean, fast checkout flow — live on both the Play Store and App Store.",
    features: [
      "Calendar-Based Delivery Scheduling",
      "Flexible, Per-Product Subscriptions",
      "Product Catalog with Price Variants",
      "Order History & Delivery Tracking",
    ],
    technologies: ["Flutter", "Dart", "BLoC", "Clean Architecture", "REST API"],
    images: [
      "/images/vatsalya_home.jpg",
      "/images/vatsalya_products.jpg",
      "/images/vatsalya_ghee_detail.jpg",
      "/images/vatsalya_subscription.jpg",
    ],
    links: [
      {
        label: "Play Store",
        type: "play",
        url: "https://play.google.com/store/apps/details?id=com.vatsalya&hl=en_IN",
      },
      {
        label: "App Store",
        type: "apple",
        url: "https://apps.apple.com/in/app/vatsalya/id6749257871",
      },
    ],
    githubUrl: null,
    accent: "#65a30d",
    accentSecondary: "#84cc16",
    accentMuted: "rgba(101,163,13,0.14)",
  },
  {
    title: "Worli Dairy App",
    subtitle: "Daily Milk Subscription & Delivery · Bengaluru",
    category: "Delivery & Subscriptions",
    liveStore: false,
    icon: "/images/worlidairy_icon.jpg",
    badge: "Customer + Rider App",
    description:
      "A daily milk-subscription app for Bengaluru with one codebase for customers and delivery riders. Customers subscribe to milk and dairy products (daily, alternate days or chosen weekdays), top up a wallet through Razorpay, track every delivery on a calendar, earn streak rewards and offers, and change orders before the 8 PM cutoff. Riders get an optimised route with photo/GPS delivery proof that keeps working offline and syncs later. Backed by a Node.js API on Render and a React admin panel on Netlify.",
    features: [
      "Flexible Subscriptions: Daily, Alternate or Pick Days",
      "Wallet Recharge with Razorpay & Low-Balance Alerts",
      "Delivery Calendar with Delivered / Skipped / Missed States",
      "Streak Rewards, Offers & Intro Pricing",
      "8 PM Order Cutoff & 7 AM Rider Lockout Rules",
      "Offline-First Rider Route with Sync Queue",
      "English + Hindi and Light / Dark / System Theme",
    ],
    technologies: [
      "Flutter",
      "Dart",
      "BLoC",
      "SQLite",
      "Razorpay",
      "REST API",
      "Node.js",
      "Offline-First",
    ],
    images: [
      {
        type: "video",
        src: "/images/worlidairy_video_1.mp4",
        poster: "/images/worlidairy_video_1_poster.jpg",
      },
      "/images/worlidairy_1.jpg",
      "/images/worlidairy_10.jpg",
      "/images/worlidairy_2.jpg",
      "/images/worlidairy_4.jpg",
      "/images/worlidairy_8.jpg",
      "/images/worlidairy_9.jpg",
      "/images/worlidairy_5.jpg",
      "/images/worlidairy_6.jpg",
      "/images/worlidairy_3.jpg",
      "/images/worlidairy_7.jpg",
    ],
    links: [],
    githubUrl: "https://github.com/Shabanshaikhramajn/worli_dairy_flutter_app.git",
    accent: "#3b82f6",
    accentSecondary: "#22d3ee",
    accentMuted: "rgba(59,130,246,0.14)",
  },
  {
    title: "Shop App",
    subtitle: "Beauty and Cosmetics E-Commerce",
    category: "E-Commerce",
    liveStore: false,
    icon: null,
    badge: "Stripe Integrated",
    description:
      "E-commerce app for beauty products built with Flutter. Features product browsing, cart management, and secure checkout. Integrated Stripe for payments and Firebase for real-time updates and user authentication.",
    features: [
      "Stripe Checkout & Payment Processing",
      "Real-Time Cart & Inventory Sync",
      "Firebase Auth & Cloud Firestore",
    ],
    technologies: ["Flutter", "Dart", "Firebase", "REST API", "Provider", "Stripe"],
    images: [
      "/images/shop_app1.png",
      "/images/shop_app2.png",
      "/images/shop_app3.png",
      "/images/shop_app4.png",
      "/images/shop_app5.png",
      "/images/shop_app6.png",
    ],
    links: [],
    githubUrl: "https://github.com/Shabanshaikhramajn/store_app_flutter.git",
    accent: "#f43f5e",
    accentSecondary: "#fb7185",
    accentMuted: "rgba(244,63,94,0.14)",
  },
  {
    title: "Ecommerce App",
    subtitle: "Fashion & Lifestyle Shopping Platform",
    category: "E-Commerce",
    liveStore: false,
    icon: null,
    badge: "Full-Stack Store",
    description:
      "A feature-rich fashion e-commerce app for men, women, and children. Includes secure authentication, product catalog browsing, ratings & reviews, cart management, wishlist functionality, and a smooth shopping experience.",
    features: [
      "Multi-Category Catalog & Search Filters",
      "Wishlist, Ratings & Customer Reviews",
      "Order Management & Secure Auth",
    ],
    technologies: ["Flutter", "Dart", "Firebase", "REST API", "Provider"],
    images: [
      "/images/ecom_1.png",
      "/images/ecom_2.png",
      "/images/ecom_3.png",
      "/images/ecom_4.png",
      "/images/ecom_5.png",
    ],
    links: [],
    githubUrl: "https://github.com/Shabanshaikhramajn/Ecommerce_Flutter.git",
    accent: "#ec4899",
    accentSecondary: "#f472b6",
    accentMuted: "rgba(236,72,153,0.14)",
  },
  {
    title: "Online Groceries Shopping",
    subtitle: "Native iOS Grocery Ordering & Delivery",
    category: "E-Commerce",
    liveStore: false,
    icon: null,
    badge: "SwiftUI + Node.js",
    description:
      "An end-to-end online grocery shopping platform developed using SwiftUI for iOS and Node.js for backend services. Enables users to browse fresh groceries, manage carts, place orders, and track order status in real time.",
    features: [
      "Native SwiftUI Animations & Layouts",
      "Node.js REST Backend Integration",
      "Real-Time Order Status Tracking",
    ],
    technologies: ["Swift", "SwiftUI", "Xcode", "Node.js"],
    images: [
      "/images/online_1.png",
      "/images/online_2.png",
      "/images/online_3.png",
      "/images/online_4.png",
      "/images/online_5.png",
      "/images/online_6.png",
      "/images/online_7.png",
      "/images/online_8.png",
      "/images/online_9.png",
    ],
    links: [],
    githubUrl: "https://github.com/Shabanshaikhramajn/OnlineGroceries_Swift.git",
    accent: "#22c55e",
    accentSecondary: "#10b981",
    accentMuted: "rgba(34,197,94,0.14)",
  },
  {
    title: "AI - Suggestions App",
    subtitle: "AI-Powered Real-Time Topic & Chat Assistant",
    category: "AI & PropTech",
    liveStore: false,
    icon: null,
    badge: "Gemini AI",
    description:
      "An AI-powered chat application that delivers real-time conversations and intelligent suggestions on trending and hot topics. Leveraging advanced Gemini AI models, the app provides context-aware responses and personalized recommendations.",
    features: [
      "Context-Aware Gemini AI Conversations",
      "Trending Topic Smart Prompts",
      "Clean BLoC State Architecture",
    ],
    technologies: ["Flutter", "Dart", "Firebase", "REST API", "Bloc", "Gemini"],
    images: [
      "/images/sugg_1.png",
      "/images/sugg_2.png",
      "/images/sugg_3.png",
      "/images/sugg_4.png",
      "/images/sugg_5.png",
    ],
    links: [],
    githubUrl: "https://github.com/Shabanshaikhramajn/AI_suggestions_app.git",
    accent: "#6366f1",
    accentSecondary: "#a855f7",
    accentMuted: "rgba(99,102,241,0.14)",
  },
];

const ImageFan = ({ images, accent, projectTitle, openGallery }) => {
  const [active, setActive] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const total = images.length;

  const prevSlide = (e) => {
    e.stopPropagation();
    setActive((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const nextSlide = (e) => {
    e.stopPropagation();
    setActive((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  // Determine left, center, and right indices for the 3D fan
  const leftIndex = (active - 1 + total) % total;
  const rightIndex = (active + 1) % total;

  const visibleIndices =
    total >= 3
      ? [
          { idx: leftIndex, role: "left" },
          { idx: active, role: "center" },
          { idx: rightIndex, role: "right" },
        ]
      : images.map((_, idx) => ({
          idx,
          role: idx === active ? "center" : idx < active ? "left" : "right",
        }));

  const getFanStyle = (role) => {
    if (role === "center") {
      return {
        rotate: 0,
        x: 0,
        y: isHovered ? -16 : -10,
        scale: isHovered ? 1.1 : 1.05,
        zIndex: 20,
        opacity: 1,
        filter: "brightness(1.03)",
      };
    }
    if (role === "left") {
      return {
        rotate: isHovered ? -12 : -7,
        x: isHovered ? -58 : -38,
        y: 6,
        scale: 0.88,
        zIndex: 10,
        opacity: 0.72,
        filter: "brightness(0.75)",
      };
    }
    return {
      rotate: isHovered ? 12 : 7,
      x: isHovered ? 58 : 38,
      y: 6,
      scale: 0.88,
      zIndex: 10,
      opacity: 0.72,
      filter: "brightness(0.75)",
    };
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        position: "relative",
        height: 310,
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        paddingBottom: 22,
        userSelect: "none",
      }}
    >
      {/* Ambient glow behind active phone screenshot */}
      <motion.div
        animate={{
          scale: isHovered ? [1, 1.15, 1] : 1,
          opacity: isHovered ? 0.55 : 0.3,
        }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          width: 190,
          height: 220,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accent}66 0%, transparent 70%)`,
          filter: "blur(24px)",
          zIndex: 1,
          pointerEvents: "none",
        }}
      />

      {/* Interactive Left / Right Arrows on Hover */}
      {total > 1 && (
        <>
          <motion.button
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : 10 }}
            whileHover={{ scale: 1.12, backgroundColor: accent }}
            whileTap={{ scale: 0.92 }}
            onClick={prevSlide}
            aria-label="Previous screenshot"
            style={{
              position: "absolute",
              left: 4,
              top: "45%",
              transform: "translateY(-50%)",
              zIndex: 30,
              width: 34,
              height: 34,
              borderRadius: "50%",
              background: "rgba(15, 23, 42, 0.8)",
              border: `1px solid ${accent}66`,
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              backdropFilter: "blur(8px)",
              boxShadow: "0 4px 16px rgba(0,0,0,0.4)",
            }}
          >
            <ChevronLeft size={18} />
          </motion.button>

          <motion.button
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : -10 }}
            whileHover={{ scale: 1.12, backgroundColor: accent }}
            whileTap={{ scale: 0.92 }}
            onClick={nextSlide}
            aria-label="Next screenshot"
            style={{
              position: "absolute",
              right: 4,
              top: "45%",
              transform: "translateY(-50%)",
              zIndex: 30,
              width: 34,
              height: 34,
              borderRadius: "50%",
              background: "rgba(15, 23, 42, 0.8)",
              border: `1px solid ${accent}66`,
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              backdropFilter: "blur(8px)",
              boxShadow: "0 4px 16px rgba(0,0,0,0.4)",
            }}
          >
            <ChevronRight size={18} />
          </motion.button>
        </>
      )}

      {/* Fullscreen Gallery Pill */}
      <motion.button
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : -6 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        onClick={(e) => {
          e.stopPropagation();
          openGallery(images, active, projectTitle);
        }}
        style={{
          position: "absolute",
          top: 4,
          right: 6,
          zIndex: 30,
          display: "flex",
          alignItems: "center",
          gap: 5,
          padding: "5px 10px",
          borderRadius: 999,
          fontSize: 11,
          fontWeight: 600,
          background: "rgba(15, 23, 42, 0.82)",
          color: "#f8fafc",
          border: `1px solid ${accent}66`,
          cursor: "pointer",
          backdropFilter: "blur(8px)",
        }}
      >
        <Maximize2 size={11} />
        {active + 1}/{total}
      </motion.button>

      {/* 3D Fan Cards */}
      {visibleIndices.map(({ idx, role }) => {
        const { src, poster, isVideo } = getMediaMeta(images[idx]);
        const animStyle = getFanStyle(role);

        return (
          <motion.div
            key={idx}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(_, info) => {
              if (info.offset.x > 40) {
                setActive((prev) => (prev === 0 ? total - 1 : prev - 1));
              } else if (info.offset.x < -40) {
                setActive((prev) => (prev === total - 1 ? 0 : prev + 1));
              }
            }}
            onClick={() => {
              if (role === "center") {
                openGallery(images, idx, projectTitle);
              } else {
                setActive(idx);
              }
            }}
            animate={animStyle}
            transition={{
              type: "spring",
              stiffness: 280,
              damping: 24,
            }}
            style={{
              position: "absolute",
              height: 255,
              cursor: "pointer",
              transformOrigin: "bottom center",
            }}
          >
            {isVideo ? (
              <video
                ref={playWhenVisible}
                src={src}
                poster={poster}
                loop
                muted
                playsInline
                preload="none"
                draggable={false}
                style={{
                  height: "100%",
                  width: "auto",
                  maxWidth: 165,
                  display: "block",
                  objectFit: "cover",
                  borderRadius: 14,
                  border:
                    role === "center"
                      ? `1.5px solid ${accent}88`
                      : "1px solid rgba(255,255,255,0.12)",
                  boxShadow:
                    role === "center"
                      ? `0 18px 40px -8px rgba(0,0,0,0.65), 0 0 20px ${accent}33`
                      : "0 10px 25px rgba(0,0,0,0.35)",
                }}
              />
            ) : (
              <img loading="lazy" decoding="async"
                src={src}
                alt={`${projectTitle} screenshot ${idx + 1}`}
                draggable={false}
                style={{
                  height: "100%",
                  width: "auto",
                  maxWidth: 165,
                  display: "block",
                  objectFit: "cover",
                  borderRadius: 14,
                  border:
                    role === "center"
                      ? `1.5px solid ${accent}88`
                      : "1px solid rgba(255,255,255,0.12)",
                  boxShadow:
                    role === "center"
                      ? `0 18px 40px -8px rgba(0,0,0,0.65), 0 0 20px ${accent}33`
                      : "0 10px 25px rgba(0,0,0,0.35)",
                }}
              />
            )}
          </motion.div>
        );
      })}

      {/* Interactive Dot Indicators for ALL images */}
      <div
        style={{
          position: "absolute",
          bottom: -2,
          display: "flex",
          gap: 6,
          zIndex: 25,
          padding: "4px 10px",
          borderRadius: 999,
          background: "rgba(15,23,42,0.55)",
          backdropFilter: "blur(6px)",
        }}
      >
        {images.map((_, i) => (
          <button
            key={i}
            onClick={(e) => {
              e.stopPropagation();
              setActive(i);
            }}
            aria-label={`View screenshot ${i + 1}`}
            style={{
              width: i === active ? 22 : 6,
              height: 6,
              borderRadius: 3,
              background: i === active ? accent : "rgba(255,255,255,0.28)",
              border: "none",
              padding: 0,
              cursor: "pointer",
              transition: "all 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          />
        ))}
      </div>
    </div>
  );
};

const ProjectCard = ({ project, index, openGallery }) => {
  const { toast } = useToast();
  const [showFeatures, setShowFeatures] = useState(false);
  const cardRef = useRef(null);

  // 3D tilt & spotlight motion values
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const spotlightX = useMotionValue(0);
  const spotlightY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [5, -5]), {
    stiffness: 200,
    damping: 25,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-5, 5]), {
    stiffness: 200,
    damping: 25,
  });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x / rect.width);
    mouseY.set(y / rect.height);
    spotlightX.set(x);
    spotlightY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const handleLink = (url) => {
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      toast({
        title: "🚧 Coming Soon",
        description: "This link isn't available yet.",
      });
    }
  };

  return (
    <motion.div
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 36, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92, y: 20 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 6) * 0.08 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        position: "relative",
        borderRadius: 24,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        background:
          "linear-gradient(180deg, rgba(30,41,59,0.55) 0%, rgba(15,23,42,0.82) 100%)",
        border: "1px solid rgba(255,255,255,0.09)",
        backdropFilter: "blur(16px)",
        transition: "border-color 0.3s ease, box-shadow 0.3s ease",
      }}
      whileHover={{
        boxShadow: `0 0 0 1px ${project.accent}66, 0 26px 68px -12px rgba(0,0,0,0.6), 0 0 36px ${project.accent}22`,
      }}
    >
      {/* Top animated gradient accent line */}
      <div
        style={{
          height: 3,
          background: `linear-gradient(90deg, ${project.accent}, ${
            project.accentSecondary || project.accent
          }, transparent)`,
        }}
      />

      {/* Top Status Bar: Live Badge + Category */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 8,
          padding: "14px 20px 0",
          zIndex: 10,
        }}
      >
        {project.liveStore ? (
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "4px 11px",
              borderRadius: 999,
              background: "rgba(16, 185, 129, 0.14)",
              border: "1px solid rgba(16, 185, 129, 0.35)",
              color: "#34d399",
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.03em",
            }}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Live on Play Store & App Store
          </div>
        ) : (
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "4px 11px",
              borderRadius: 999,
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.12)",
              color: "rgba(255,255,255,0.7)",
              fontSize: 11,
              fontWeight: 500,
            }}
          >
            <Smartphone size={12} />
            {project.category}
          </div>
        )}

        {project.badge && (
          <span
            style={{
              fontSize: 11,
              fontWeight: 600,
              padding: "3px 10px",
              borderRadius: 999,
              background: project.accentMuted,
              color: project.accent,
              border: `1px solid ${project.accent}44`,
            }}
          >
            {project.badge}
          </span>
        )}
      </div>

      {/* Image Fan Container */}
      <div
        style={{
          background: `radial-gradient(ellipse at 50% 105%, ${project.accentMuted} 0%, transparent 72%)`,
          padding: "12px 24px 18px",
        }}
      >
        <ImageFan
          images={project.images}
          accent={project.accent}
          projectTitle={project.title}
          openGallery={openGallery}
        />
      </div>

      {/* Divider */}
      <div
        style={{
          height: "1px",
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)",
          margin: "0 20px",
        }}
      />

      {/* Content */}
      <div
        style={{
          padding: "18px 22px 22px",
          display: "flex",
          flexDirection: "column",
          flex: 1,
        }}
      >
        {/* App Icon + Title + Subtitle */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginBottom: 12,
          }}
        >
          {project.icon ? (
            <motion.div
              whileHover={{ scale: 1.08, rotate: -4 }}
              transition={{ type: "spring", stiffness: 300 }}
              style={{
                width: 52,
                height: 52,
                borderRadius: 14,
                overflow: "hidden",
                flexShrink: 0,
                border: `1.5px solid ${project.accent}55`,
                boxShadow: `0 8px 20px -4px ${project.accent}44`,
                background: "#0f172a",
              }}
            >
              <img loading="lazy" decoding="async"
                src={project.icon}
                alt={`${project.title} icon`}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            </motion.div>
          ) : (
            <motion.div
              whileHover={{ scale: 1.08, rotate: 4 }}
              style={{
                width: 48,
                height: 48,
                borderRadius: 14,
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: project.accentMuted,
                border: `1.5px solid ${project.accent}44`,
                color: project.accent,
              }}
            >
              <Layers size={22} />
            </motion.div>
          )}

          <div style={{ minWidth: 0, flex: 1 }}>
            <p
              style={{
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: project.accent,
                marginBottom: 3,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {project.subtitle}
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <h3
                style={{
                  fontSize: 21,
                  fontWeight: 700,
                  color: "#f8fafc",
                  margin: 0,
                  letterSpacing: "-0.02em",
                }}
              >
                {project.title}
              </h3>
              {project.developer && (
                <span
                  style={{
                    fontSize: 11,
                    color: "rgba(255,255,255,0.4)",
                    fontWeight: 500,
                  }}
                >
                  · {project.developer}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Description */}
        <p
          style={{
            fontSize: 13.5,
            lineHeight: 1.68,
            color: "rgba(255,255,255,0.62)",
            marginBottom: 14,
            flex: 1,
          }}
        >
          {project.description}
        </p>

        {/* Interactive Key Features Accordion */}
        {project.features && project.features.length > 0 && (
          <div style={{ marginBottom: 14 }}>
            <button
              onClick={() => setShowFeatures((prev) => !prev)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontSize: 12,
                fontWeight: 600,
                color: project.accent,
                background: "transparent",
                border: "none",
                padding: "2px 0",
                cursor: "pointer",
              }}
            >
              <Sparkles size={13} />
              {showFeatures
                ? "Hide Key Highlights"
                : `Explore ${project.features.length} Key Features`}
            </button>

            <AnimatePresence initial={false}>
              {showFeatures && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  style={{ overflow: "hidden" }}
                >
                  <div
                    style={{
                      marginTop: 8,
                      padding: "10px 12px",
                      borderRadius: 12,
                      background: "rgba(15, 23, 42, 0.65)",
                      border: `1px solid ${project.accent}33`,
                      display: "grid",
                      gridTemplateColumns: "1fr",
                      gap: 6,
                    }}
                  >
                    {project.features.map((feat, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.04 }}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 7,
                          fontSize: 12,
                          color: "rgba(255,255,255,0.8)",
                        }}
                      >
                        <CheckCircle2
                          size={13}
                          style={{ color: project.accent, flexShrink: 0 }}
                        />
                        <span>{feat}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Tech Stack Pills */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 6,
            marginBottom: 18,
          }}
        >
          {project.technologies.map((tech, i) => (
            <motion.span
              key={i}
              whileHover={{ scale: 1.07, y: -1 }}
              style={{
                fontSize: 11,
                fontWeight: 500,
                padding: "4px 10px",
                borderRadius: 20,
                background: project.accentMuted,
                color: project.accent,
                border: `1px solid ${project.accent}33`,
                letterSpacing: "0.02em",
                cursor: "default",
              }}
            >
              {tech}
            </motion.span>
          ))}
        </div>

        {/* Store & Source Action Buttons */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          {project.links.map((link, i) => {
            const isPlay =
              link.type === "play" ||
              link.label.toLowerCase().includes("play");
            return (
              <motion.button
                key={i}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => handleLink(link.url)}
                style={{
                  flex: 1,
                  minWidth: 130,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 7,
                  padding: "10px 16px",
                  borderRadius: 12,
                  background: isPlay
                    ? `linear-gradient(135deg, ${project.accent}, ${
                        project.accentSecondary || project.accent
                      })`
                    : "rgba(255,255,255,0.08)",
                  color: "#fff",
                  fontSize: 13,
                  fontWeight: 600,
                  border: isPlay
                    ? "none"
                    : `1px solid ${project.accent}55`,
                  cursor: "pointer",
                  boxShadow: isPlay
                    ? `0 8px 20px -4px ${project.accent}66`
                    : "none",
                }}
              >
                {isPlay ? <PlayStoreIcon /> : <AppStoreIcon />}
                <span>{link.label}</span>
                <ArrowUpRight size={14} />
              </motion.button>
            );
          })}

          {project.githubUrl && (
            <motion.button
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => handleLink(project.githubUrl)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 7,
                padding: "10px 18px",
                borderRadius: 12,
                background: "rgba(255,255,255,0.07)",
                color: "rgba(255,255,255,0.85)",
                fontSize: 13,
                fontWeight: 600,
                border: "1px solid rgba(255,255,255,0.14)",
                cursor: "pointer",
              }}
            >
              <Github size={15} />
              Source Code
              <ArrowUpRight size={13} />
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const WORK360_SLIDES = [
  {
    title: "Live Walkthrough",
    caption: "Screen recording of the Work360 macOS client — sign in, attendance reports, company policies and personal performance.",
    video: "/images/work360_video.mp4",
    poster: "/images/work360_video_poster.jpg",
  },
  {
    title: "Sign In",
    caption: "Secure authentication screen for the Work360 desktop client.",
    image: work360Login,
  },
  {
    title: "Attendance Reports",
    caption: "Outstanding-attendance score, daily hours chart, and a monthly present/late/overtime breakdown.",
    image: work360AttendanceReports,
  },
  {
    title: "Attendance History",
    caption: "A full calendar view of attendance history with per-day clock-in / clock-out logs.",
    image: work360AttendanceHistory,
  },
  {
    title: "My Performance",
    caption: "Personal performance dashboard — completion rate, weekly task trends, and recently completed work.",
    image: work360Performance,
  },
  {
    title: "Team Board",
    caption: "Company-wide Kanban board for tracking every task's status across the team in real time.",
    image: work360TeamBoard,
  },
];

const DAIRY_ADMIN_SLIDES = [
  {
    title: "Sign In · Dark Theme",
    caption: "OTP sign-in with a language switch (EN / हिं) and a System / Light / Dark theme switch always one tap away.",
    image: dairyAdminLogin,
  },
  {
    title: "Today · Live Dashboard",
    caption: "Deliveries, pending and missed stops, open complaints, route progress refreshed every 5 seconds, and a rider streak leaderboard.",
    image: dairyAdminDashboard,
  },
  {
    title: "Riders & Routes",
    caption: "Route builder to add riders, assign customers and reorder every stop in delivery order.",
    image: dairyAdminRiders,
  },
  {
    title: "Product Catalogue",
    caption: "Manage dairy and milk products, units and prices; deactivated products stay deliverable for existing subscriptions.",
    image: dairyAdminProducts,
  },
  {
    title: "Reports · Hindi + Light",
    caption: "Revenue net of offers, discounts given, deliveries made and the daily not-delivered rate — fully localized with the light theme.",
    image: dairyAdminReports,
  },
  {
    title: "Settings & Time Machine",
    caption: "Order cutoff, rider lockout and offline-sync grace, plus a demo time machine that moves the server clock for reviewers.",
    image: dairyAdminSettings,
  },
  {
    title: "Today · Hindi + Light",
    caption: "The same live dashboard rendered in Hindi with the light theme — every label, menu and chart is translated.",
    image: dairyAdminDashboardHi,
  },
];

const LOAN_EMI_SLIDES = [
  {
    title: "EMI Calculator",
    caption: "Loan amount, rate and tenure with synced sliders, quick-start presets, and an animated principal-vs-interest donut with the full yearly repayment schedule.",
    image: "/images/loanemi_1_calculator.webp",
  },
  {
    title: "Monthly Schedule",
    caption: "Switch the repayment schedule between yearly and monthly views — principal, interest and closing balance for every instalment.",
    image: "/images/loanemi_2_monthly.webp",
  },
  {
    title: "Dark Theme",
    caption: "Light and dark themes, defaulting to the operating system setting and remembered between visits.",
    image: "/images/loanemi_3_dark.webp",
  },
  {
    title: "English / Hindi",
    caption: "A typed localization system with live English and Hindi switching, including locale-aware number formatting.",
    image: "/images/loanemi_4_hindi.webp",
  },
  {
    title: "Calculation History",
    caption: "Every calculation is saved automatically — search, filter by method, reuse an entry, delete with undo, or clear all.",
    image: "/images/loanemi_5_history.webp",
  },
];

const BELLOKEY_SLIDES = [
  {
    title: "Bello AI Walkthrough",
    caption: "Live screen recording of the portal's Bello AI assistant — ask for lead performance and commissions in plain language, then create a listing conversationally with a map location picker and photo upload.",
    video: "/images/bellokey_dev_video.mp4",
    poster: "/images/bellokey_dev_video_poster.jpg",
  },
  {
    title: "Dashboard Overview",
    caption: "Real-time overview of sales, occupancy, active agents, portfolio value, and growth trends.",
    image: bellokeyDashboard,
  },
  {
    title: "Date-Based Pricing",
    caption: "Airbnb-style calendar pricing — set peak, weekend, holiday and off-peak rates per date range, with the average nightly rate at a glance.",
    image: bellokeyPricingCalendar,
  },
  {
    title: "Properties Portfolio",
    caption: "Portfolio-wide view of property value, views, inquiries, saves, and listing performance.",
    image: bellokeyProperties,
  },
  {
    title: "Team Performance",
    caption: "Commission tracking, revenue trends, and a leaderboard of top-performing agents.",
    image: bellokeyTeamPerformance,
  },
  {
    title: "Marketing Overview",
    caption: "Lead generation, campaign performance, connected ad accounts, and conversion funnel.",
    image: bellokeyMarketing,
  },
  {
    title: "Live Tours",
    caption: "Live virtual property tours with real-time viewer count and engagement analytics.",
    image: bellokeyLiveTours,
  },
  {
    title: "Billing & Wallet",
    caption: "Subscription plans, credit packages, and payment management for the agency.",
    image: bellokeyBilling,
  },
];

const BELLOKEY_ADMIN_SLIDES = [
  {
    title: "Dashboard Overview",
    caption: "Platform-wide stats — user growth, AI-chat intent breakdown, gender/age distribution, and property analytics at a glance.",
    image: bellokeyAdminDashboard,
  },
  {
    title: "App Analytics",
    caption: "Mobile app performance — downloads, active users, retention cohorts, and crash-free rate across iOS and Android.",
    image: bellokeyAdminAppAnalytics,
  },
  {
    title: "AI Chat Analytics",
    caption: "Usage analytics for the in-app AI assistant — session volume, message trends, and intent breakdown over time.",
    image: bellokeyAdminChatAnalytics,
  },
  {
    title: "User Management",
    caption: "Searchable directory of every platform user, with role and status controls and account-level analytics.",
    image: bellokeyAdminUsers,
  },
  {
    title: "Subscriptions & Credits",
    caption: "Revenue, credit utilization, and subscription-health tracking, plus full control over pricing plans.",
    image: bellokeyAdminSubscriptions,
  },
  {
    title: "Reports & Moderation",
    caption: "Moderation queue for flagged content and accounts — reports by reason, status, target type, and risk level.",
    image: bellokeyAdminReports,
  },
];

const PLATFORM_TAG_META = {
  "macos": {
    icon: Apple,
    className:
      "bg-gradient-to-r from-pink-500/30 to-fuchsia-500/30 border-pink-400/60 text-pink-200 shadow-pink-500/30",
  },
  "windows": {
    icon: AppWindow,
    className:
      "bg-gradient-to-r from-sky-500/35 to-blue-600/35 border-sky-400/60 text-sky-100 shadow-sky-500/30",
  },
  "linux": {
    icon: Terminal,
    className:
      "bg-gradient-to-r from-yellow-400/30 to-orange-500/30 border-yellow-400/60 text-yellow-200 shadow-yellow-500/30",
  },
  "flutter web": {
    icon: Globe,
    className:
      "bg-gradient-to-r from-cyan-500/25 to-blue-500/25 border-cyan-400/50 text-cyan-200",
  },
};

const DEFAULT_TAG_META = {
  icon: null,
  className: "bg-white/10 border-white/20 text-white/70",
};

const PlatformTags = ({ tag }) => {
  if (!tag) return null;
  const parts = tag.split("·").map((part) => part.trim()).filter(Boolean);

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
      {parts.map((part) => {
        const meta = PLATFORM_TAG_META[part.toLowerCase()] || DEFAULT_TAG_META;
        const Icon = meta.icon;
        return (
          <motion.span
            key={part}
            whileHover={{ scale: 1.08, y: -1 }}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-extrabold tracking-wide border shadow-sm ${meta.className}`}
          >
            {Icon && <Icon size={12} strokeWidth={2.5} />}
            {part}
          </motion.span>
        );
      })}
    </div>
  );
};

const ProjectShowcase = ({
  badgeIcon: BadgeIcon,
  badgeLabel,
  title,
  tag,
  description,
  techTags,
  slides,
  liveUrl,
  links = [],
  highlights = [],
  altPrefix,
  aspectClass = "aspect-[1351/890]",
  openGallery,
  cardIndex = 0,
}) => {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const [imgHovered, setImgHovered] = useState(false);

  const total = slides.length;

  const goTo = (nextIndex) => {
    setDirection(nextIndex > index ? 1 : -1);
    setIndex((nextIndex + total) % total);
  };

  const activeSlide = slides[index];
  const activeIsVideo = Boolean(activeSlide.video);

  // Image slides rotate on a timer; a video slide plays through, then moves on when it ends.
  useEffect(() => {
    if (paused || activeIsVideo) return undefined;
    const timer = setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % total);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused, total, activeIsVideo]);

  const galleryItems = slides.map((s) =>
    s.video ? { type: "video", src: s.video, poster: s.poster } : s.image
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: cardIndex * 0.12 }}
      whileHover={{
        y: -6,
        boxShadow: "0 25px 70px -20px rgba(139,92,246,0.35)",
        transition: { type: "spring", stiffness: 300, damping: 22 },
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      style={{
        position: "relative",
        borderRadius: 24,
        overflow: "hidden",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background:
          "linear-gradient(180deg, rgba(30,41,59,0.55) 0%, rgba(15,23,42,0.82) 100%)",
        border: "1px solid rgba(255,255,255,0.09)",
        backdropFilter: "blur(16px)",
      }}
    >
      <motion.div
        animate={{ backgroundPosition: ["0% 50%", "200% 50%"] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }}
        style={{
          height: 3,
          backgroundImage: "linear-gradient(90deg, #a855f7, #3b82f6, transparent, #a855f7)",
          backgroundSize: "200% 100%",
        }}
      />

      <div style={{ padding: "22px 24px 0" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 10,
            marginBottom: 14,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "4px 11px",
              borderRadius: 999,
              background: "rgba(168, 85, 247, 0.14)",
              border: "1px solid rgba(168, 85, 247, 0.35)",
              color: "#c084fc",
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.05em",
            }}
          >
            <BadgeIcon size={12} />
            {badgeLabel}
          </div>

          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
                padding: "4px 11px",
                borderRadius: 999,
                background: "rgba(255,255,255,0.07)",
                border: "1px solid rgba(255,255,255,0.14)",
                color: "rgba(255,255,255,0.85)",
                fontSize: 11,
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              View Live
              <ArrowUpRight size={12} />
            </a>
          )}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6, flexWrap: "wrap" }}>
          <h3 style={{ fontSize: 26, fontWeight: 800, color: "#f8fafc", margin: 0, letterSpacing: "-0.02em" }}>
            {title}
          </h3>
          <PlatformTags tag={tag} />
        </div>

        <p style={{ fontSize: 13.5, lineHeight: 1.65, color: "rgba(255,255,255,0.65)", marginBottom: 16 }}>
          {description}
        </p>

        {highlights.length > 0 && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: 10,
              marginBottom: 16,
            }}
          >
            {highlights.map((h, hi) => {
              const HIcon = h.icon;
              const active = h.slide === index;
              return (
                <motion.button
                  key={h.title}
                  type="button"
                  onClick={() => {
                    setPaused(true);
                    goTo(h.slide);
                  }}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: hi * 0.07 }}
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  aria-label={`Show ${h.title}`}
                  style={{
                    textAlign: "left",
                    cursor: "pointer",
                    padding: "12px 14px",
                    borderRadius: 14,
                    color: "inherit",
                    background: active ? "rgba(168,85,247,0.16)" : "rgba(255,255,255,0.04)",
                    border: `1px solid ${active ? "rgba(168,85,247,0.55)" : "rgba(255,255,255,0.1)"}`,
                    transition: "background 0.3s, border-color 0.3s",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 5 }}>
                    <HIcon size={15} color={active ? "#c084fc" : "rgba(255,255,255,0.7)"} />
                    <span style={{ fontSize: 12.5, fontWeight: 700, color: "#f8fafc" }}>{h.title}</span>
                  </div>
                  <p style={{ fontSize: 11.5, lineHeight: 1.5, color: "rgba(255,255,255,0.6)", margin: 0 }}>{h.text}</p>
                </motion.button>
              );
            })}
          </div>
        )}

        {links.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
            {links.map((l) => {
              const LIcon = l.icon;
              return (
                <motion.a
                  key={l.label}
                  href={l.url}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ y: -2, scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "7px 13px",
                    borderRadius: 999,
                    fontSize: 12,
                    fontWeight: 600,
                    textDecoration: "none",
                    color: "#f8fafc",
                    background: "rgba(255,255,255,0.07)",
                    border: "1px solid rgba(255,255,255,0.16)",
                  }}
                >
                  <LIcon size={13} />
                  {l.label}
                  <ArrowUpRight size={12} />
                </motion.a>
              );
            })}
          </div>
        )}

        <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginBottom: 18 }}>
          {techTags.map((tagItem) => {
            // A tag is a plain string, or { label, color, icon } for a coloured platform chip.
            const isObj = typeof tagItem === "object";
            const label = isObj ? tagItem.label : tagItem;
            const color = isObj ? tagItem.color : null;
            const TagIcon = isObj ? tagItem.icon : null;
            return (
              <motion.span
                key={label}
                whileHover={{ scale: 1.08, y: -1 }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                  fontSize: 11,
                  fontWeight: 700,
                  padding: "4px 10px",
                  borderRadius: 999,
                  background: color
                    ? `linear-gradient(135deg, ${color}33, ${color}14)`
                    : "rgba(255,255,255,0.06)",
                  border: `1px solid ${color ? `${color}80` : "rgba(255,255,255,0.12)"}`,
                  color: color || "rgba(255,255,255,0.75)",
                  boxShadow: color ? `0 0 14px -4px ${color}99` : "none",
                  cursor: "default",
                }}
              >
                {TagIcon && <TagIcon size={12} />}
                {label}
              </motion.span>
            );
          })}
        </div>
      </div>

      <div style={{ padding: "0 24px 24px", marginTop: "auto" }}>
        <motion.div
          onMouseEnter={() => setImgHovered(true)}
          onMouseLeave={() => setImgHovered(false)}
          onClick={() => openGallery && openGallery(galleryItems, index, `${title} — ${activeSlide.title}`)}
          whileHover={{
            boxShadow: "0 22px 50px -14px rgba(168,85,247,0.4)",
          }}
          style={{
            position: "relative",
            borderRadius: 16,
            overflow: "hidden",
            border: "1px solid rgba(255,255,255,0.1)",
            background: "#0b0f1a",
            cursor: openGallery ? "pointer" : "default",
          }}
        >
          <div className={`relative w-full ${aspectClass} overflow-hidden`}>
            <AnimatePresence initial={false} custom={direction} mode="wait">
              {activeSlide.video ? (
                <motion.video
                  key={activeSlide.title}
                  ref={playWhenVisible}
                  src={activeSlide.video}
                  poster={activeSlide.poster}
                  muted
                  playsInline
                  preload="metadata"
                  onEnded={() => {
                    setDirection(1);
                    setIndex((prev) => (prev + 1) % total);
                  }}
                  aria-label={`${altPrefix} — ${activeSlide.title}`}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -direction * 50 }}
                  transition={{ duration: 0.55, ease: "easeInOut" }}
                  className="absolute inset-0 w-full h-full object-contain"
                />
              ) : (
                <motion.img loading="lazy" decoding="async"
                  key={activeSlide.title}
                  src={activeSlide.image}
                  alt={`${altPrefix} — ${activeSlide.title}`}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 50 }}
                  animate={{ opacity: 1, x: 0, scale: imgHovered ? 1.045 : 1 }}
                  exit={{ opacity: 0, x: -direction * 50 }}
                  transition={{ duration: 0.55, ease: "easeInOut" }}
                  className="absolute inset-0 w-full h-full object-contain"
                />
              )}
            </AnimatePresence>
          </div>

          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: imgHovered ? 1 : 0, y: imgHovered ? 0 : -6 }}
            style={{
              position: "absolute",
              top: 10,
              right: 10,
              zIndex: 30,
              display: "flex",
              alignItems: "center",
              gap: 5,
              padding: "5px 11px",
              borderRadius: 999,
              fontSize: 11,
              fontWeight: 600,
              background: "rgba(15, 23, 42, 0.82)",
              color: "#f8fafc",
              border: "1px solid rgba(168,85,247,0.4)",
              backdropFilter: "blur(8px)",
              pointerEvents: "none",
            }}
          >
            <Maximize2 size={11} />
            View Full Screen
          </motion.div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              goTo(index - 1);
            }}
            aria-label="Previous screen"
            style={{
              position: "absolute",
              left: 10,
              top: "50%",
              transform: "translateY(-50%)",
              zIndex: 10,
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: "rgba(15, 23, 42, 0.75)",
              border: "1px solid rgba(255,255,255,0.15)",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              backdropFilter: "blur(8px)",
            }}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              goTo(index + 1);
            }}
            aria-label="Next screen"
            style={{
              position: "absolute",
              right: 10,
              top: "50%",
              transform: "translateY(-50%)",
              zIndex: 10,
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: "rgba(15, 23, 42, 0.75)",
              border: "1px solid rgba(255,255,255,0.15)",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              backdropFilter: "blur(8px)",
            }}
          >
            <ChevronRight size={18} />
          </button>

          <div
            className="hidden sm:block"
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              padding: "14px 18px",
              background: "linear-gradient(0deg, rgba(0,0,0,0.75) 0%, transparent 100%)",
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.title}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
              >
                <p style={{ color: "#fff", fontSize: 13.5, fontWeight: 700, marginBottom: 2 }}>
                  {activeSlide.title}
                </p>
                <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, lineHeight: 1.5 }}>
                  {activeSlide.caption}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        <div className="sm:hidden" style={{ marginTop: 12 }}>
          <p style={{ color: "#fff", fontSize: 13.5, fontWeight: 700, marginBottom: 2 }}>{activeSlide.title}</p>
          <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, lineHeight: 1.5, margin: 0 }}>{activeSlide.caption}</p>
        </div>

        <div style={{ display: "flex", justifyContent: "center", gap: 7, marginTop: 14 }}>
          {slides.map((slide, i) => (
            <button
              key={slide.title}
              onClick={() => goTo(i)}
              aria-label={`Show ${slide.title}`}
              style={{
                width: i === index ? 22 : 7,
                height: 7,
                borderRadius: 999,
                border: "none",
                cursor: "pointer",
                background:
                  i === index
                    ? "linear-gradient(90deg, #a855f7, #3b82f6)"
                    : "rgba(255,255,255,0.18)",
                transition: "all 0.3s ease",
              }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const CATEGORIES = [
  { id: "all", label: "All Projects" },
  { id: "live", label: "Live on Store" },
  { id: "AI & PropTech", label: "AI & PropTech" },
  { id: "Social & Media", label: "Social & Live" },
  { id: "FinTech", label: "FinTech" },
  { id: "E-Commerce", label: "E-Commerce" },
  { id: "Delivery & Subscriptions", label: "Delivery" },
];

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showAllApps, setShowAllApps] = useState(false);
  const [showMoreWeb, setShowMoreWeb] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryImages, setGalleryImages] = useState([]);
  const [selectedImage, setSelectedImage] = useState(0);
  const [galleryTitle, setGalleryTitle] = useState("");

  const filteredProjects = projects.filter((p) => {
    if (selectedCategory === "all") return true;
    if (selectedCategory === "live") return p.liveStore;
    return p.category === selectedCategory;
  });

  const liveAppsCount = projects.filter((p) => p.liveStore).length;

  const INITIAL_APPS_VISIBLE = 6;
  const visibleProjects = showAllApps
    ? filteredProjects
    : filteredProjects.slice(0, INITIAL_APPS_VISIBLE);
  const hasMoreApps = filteredProjects.length > INITIAL_APPS_VISIBLE;

  useEffect(() => {
    setShowAllApps(false);
  }, [selectedCategory]);

  return (
    <section id="projects" style={{ padding: "16px 16px 24px" }}>
      <div style={{ maxWidth: 1160, margin: "0 auto" }}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: 20 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 16px",
              borderRadius: 999,
              background: "rgba(59, 130, 246, 0.12)",
              border: "1px solid rgba(59, 130, 246, 0.3)",
              color: "#60a5fa",
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: 14,
            }}
          >
            <Sparkles size={14} />
            Production Portfolio · 15+ Apps Live on Stores
          </motion.div>

          <h2
            style={{
              fontSize: "clamp(32px, 5vw, 52px)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "hsl(var(--foreground))",
              margin: "0 0 14px",
            }}
          >
            Featured{" "}
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">
              Mobile Applications
            </span>
          </h2>

          <p
            style={{
              color: "hsl(var(--muted-foreground))",
              fontSize: 15.5,
              maxWidth: 620,
              margin: "0 auto 16px",
              lineHeight: 1.6,
            }}
          >
            Real-world Flutter & native mobile apps deployed on{" "}
            <span className="text-foreground font-medium">
              Google Play Store
            </span>{" "}
            and{" "}
            <span className="text-foreground font-medium">Apple App Store</span>{" "}
            — spanning AI PropTech, Live Streaming Social, and Cross-Border
            FinTech.
          </p>

          {/* Interactive Category Filter Tabs */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 8,
              maxWidth: 760,
              margin: "0 auto",
            }}
          >
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              const count =
                cat.id === "all"
                  ? projects.length
                  : cat.id === "live"
                  ? liveAppsCount
                  : projects.filter((p) => p.category === cat.id).length;

              return (
                <motion.button
                  key={cat.id}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setSelectedCategory(cat.id)}
                  style={{
                    position: "relative",
                    padding: "8px 16px",
                    borderRadius: 999,
                    fontSize: 13,
                    fontWeight: 600,
                    color: isActive ? "#fff" : "hsl(var(--muted-foreground))",
                    background: isActive
                      ? "transparent"
                      : "hsl(var(--muted) / 0.6)",
                    border: isActive
                      ? "1px solid rgba(59,130,246,0.5)"
                      : "1px solid hsl(var(--border))",
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    overflow: "hidden",
                  }}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeProjectCategory"
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 28,
                      }}
                      style={{
                        position: "absolute",
                        inset: 0,
                        background:
                          "linear-gradient(135deg, rgba(59,130,246,0.85), rgba(139,92,246,0.85))",
                        zIndex: -1,
                      }}
                    />
                  )}
                  <span>{cat.label}</span>
                  <span
                    style={{
                      fontSize: 11,
                      padding: "1px 7px",
                      borderRadius: 999,
                      background: isActive
                        ? "rgba(255,255,255,0.2)"
                        : "hsl(var(--muted) / 0.8)",
                      color: isActive ? "#fff" : "hsl(var(--muted-foreground))",
                    }}
                  >
                    {count}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(340px, 100%), 1fr))",
            gap: 16,
          }}
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, i) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={i}
                openGallery={(images, imgIndex, title) => {
                  setGalleryImages(images);
                  setSelectedImage(imgIndex);
                  setGalleryTitle(title || project.title);
                  setGalleryOpen(true);
                }}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {hasMoreApps && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ display: "flex", justifyContent: "center", marginTop: 18, marginBottom: 24 }}
          >
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setShowAllApps((prev) => !prev)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "11px 26px",
                borderRadius: 999,
                fontSize: 14,
                fontWeight: 600,
                color: "#fff",
                background: "linear-gradient(135deg, rgba(59,130,246,0.9), rgba(139,92,246,0.9))",
                border: "1px solid rgba(255,255,255,0.14)",
                cursor: "pointer",
                boxShadow: "0 10px 30px -10px rgba(99,102,241,0.6)",
              }}
            >
              {showAllApps ? "Show Less" : `Show ${filteredProjects.length - INITIAL_APPS_VISIBLE} More Apps`}
              <motion.span
                animate={{ rotate: showAllApps ? 180 : 0 }}
                transition={{ duration: 0.3 }}
                style={{ display: "flex" }}
              >
                <ChevronDown size={16} />
              </motion.span>
            </motion.button>
          </motion.div>
        )}

        {/* Desktop & Web Platforms Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", margin: hasMoreApps ? "0 0 18px" : "24px 0 18px" }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 16px",
              borderRadius: 999,
              background: "rgba(168, 85, 247, 0.12)",
              border: "1px solid rgba(168, 85, 247, 0.3)",
              color: "#c084fc",
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: 14,
            }}
          >
            <Monitor size={14} />
            Desktop & Web Engineering
          </motion.div>

          <h2
            style={{
              fontSize: "clamp(28px, 4.2vw, 44px)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "hsl(var(--foreground))",
              margin: "0 0 14px",
            }}
          >
            Desktop &{" "}
            <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-emerald-400 bg-clip-text text-transparent">
              Web Platforms
            </span>
          </h2>

          <p
            style={{
              color: "hsl(var(--muted-foreground))",
              fontSize: 15.5,
              maxWidth: 640,
              margin: "0 auto",
              lineHeight: 1.6,
            }}
          >
            Larger, production back-office systems built solo — a cross-platform desktop HRMS, two
            Flutter Web consoles and a React + Node.js dairy operations platform, each with its own large, modular codebase. Hover a screenshot to zoom in,
            click it to view full screen.
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: 16,
            marginBottom: 16,
          }}
        >
          <ProjectShowcase
            cardIndex={0}
            badgeIcon={Globe}
            badgeLabel="FEATURED WEB APPLICATION"
            title="BelloKey Developer Portal"
            tag="Flutter Web · Admin Console"
            description="A Flutter web admin console powering the BelloKey real-estate platform's back office — property portfolio analytics, agent and team performance, live engagement tracking, marketing campaigns, commission and billing, and live virtual property tours, all built on a large multi-module Clean Architecture + BLoC codebase."
            techTags={["Flutter Web", "Dart", "BLoC", "Clean Architecture", "fl_chart", "WebRTC", "Google Fonts", "REST API"]}
            slides={BELLOKEY_SLIDES}
            liveUrl="https://developer.bellokey.com/login"
            altPrefix="BelloKey Developer Portal"
            aspectClass="aspect-[16/9]"
            openGallery={(images, imgIndex, galleryTitleText) => {
              setGalleryImages(images);
              setSelectedImage(imgIndex);
              setGalleryTitle(galleryTitleText);
              setGalleryOpen(true);
            }}
          />
          <ProjectShowcase
            cardIndex={1}
            badgeIcon={Server}
            badgeLabel="FEATURED FULL-STACK WEB APP"
            title="Dairy Delivery Admin"
            tag="React · Node.js · Netlify · Render"
            description="The operations console for a daily milk-subscription business: live delivery tracking, rider route builder, product catalogue, offers, complaints and revenue reports. A React + TypeScript frontend hosted on Netlify talks to a Node.js + Express + SQLite backend hosted on Render, which also serves the Flutter customer and rider apps. Ships with a System / Light / Dark theme and full English / Hindi localization."
            techTags={["React 19", "TypeScript", "Vite", "Node.js", "Express", "SQLite", "JWT", "Razorpay", "Netlify", "Render", "i18n", "Dark / Light Theme"]}
            slides={DAIRY_ADMIN_SLIDES}
            liveUrl="https://worlireact.netlify.app/"
            highlights={[
              { icon: Moon, title: "Dark theme", text: "Deep navy dark mode, remembered per browser.", slide: 0 },
              { icon: Sun, title: "Light theme", text: "Clean light mode, or follow the system setting.", slide: 4 },
              { icon: Languages, title: "English + Hindi", text: "Every screen translates instantly, no reload.", slide: 6 },
              { icon: Palette, title: "Live dashboard", text: "Route progress refreshes every 5 seconds.", slide: 1 },
            ]}
            links={[
              { label: "Admin on Netlify", url: "https://worlireact.netlify.app/", icon: Globe },
              { label: "API on Render", url: "https://dairy-delivery-api.onrender.com/api/health", icon: Server },
              { label: "React repo", url: "https://github.com/Shabanshaikhramajn/worli_dairy_admin_react", icon: Github },
              { label: "Node.js repo", url: "https://github.com/Shabanshaikhramajn/worli_dairy_backend_nodejs", icon: Github },
              { label: "Flutter app repo", url: "https://github.com/Shabanshaikhramajn/worli_dairy_flutter_app", icon: Github },
            ]}
            altPrefix="Dairy Delivery Admin"
            aspectClass="aspect-[1400/645]"
            openGallery={(images, imgIndex, galleryTitleText) => {
              setGalleryImages(images);
              setSelectedImage(imgIndex);
              setGalleryTitle(galleryTitleText);
              setGalleryOpen(true);
            }}
          />
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))",
            gap: 16,
            marginBottom: 20,
            alignItems: "stretch",
          }}
        >
          <ProjectShowcase
            cardIndex={2}
            badgeIcon={Monitor}
            badgeLabel="FEATURED DESKTOP APPLICATION"
            title="Work360"
            tag="macOS · Windows · Linux"
            description="A full HRMS (Human Resource Management System) desktop application built end-to-end in Flutter — covering attendance tracking, task and leave management, team Kanban boards, and personal performance analytics, running natively across macOS, Windows, and Linux from one Dart codebase. Designed and built solo, from architecture to UI."
            techTags={["Flutter", "Dart", "BLoC", "Clean Architecture", "GetIt", "GoRouter", "Dio", "Hive"]}
            slides={WORK360_SLIDES}
            altPrefix="Work360 desktop app"
            aspectClass="aspect-[1351/890]"
            openGallery={(images, imgIndex, galleryTitleText) => {
              setGalleryImages(images);
              setSelectedImage(imgIndex);
              setGalleryTitle(galleryTitleText);
              setGalleryOpen(true);
            }}
          />
          <ProjectShowcase
            cardIndex={3}
            badgeIcon={Globe}
            badgeLabel="FEATURED ADMIN PLATFORM"
            title="BelloKey Admin"
            tag="Flutter Web · Internal Console"
            description="The internal admin console for the BelloKey platform — giving the team one dashboard to track app and AI-chat analytics, manage users and subscriptions, moderate flagged reports, and run distress-deal, news, and Telegram-lead operations. A large, modular Flutter Web app with its own file-size and code-quality enforcement via Git hooks and CI."
            techTags={["Flutter Web", "Dart", "GetX", "Dio", "fl_chart", "data_table_2", "WebSocket", "PDF Export"]}
            slides={BELLOKEY_ADMIN_SLIDES}
            altPrefix="BelloKey Admin"
            aspectClass="aspect-[16/9]"
            openGallery={(images, imgIndex, galleryTitleText) => {
              setGalleryImages(images);
              setSelectedImage(imgIndex);
              setGalleryTitle(galleryTitleText);
              setGalleryOpen(true);
            }}
          />
        </div>

        <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}>
          <motion.button
            type="button"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setShowMoreWeb((prev) => !prev)}
            aria-expanded={showMoreWeb}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "10px 24px",
              borderRadius: 999,
              fontSize: 14,
              fontWeight: 600,
              color: "#fff",
              background: "linear-gradient(135deg, rgba(59,130,246,0.9), rgba(139,92,246,0.9))",
              border: "1px solid rgba(255,255,255,0.14)",
              cursor: "pointer",
              boxShadow: "0 10px 30px -10px rgba(99,102,241,0.6)",
            }}
          >
            {showMoreWeb ? "Show Less" : "Show 1 More Web Project"}
            <motion.span animate={{ rotate: showMoreWeb ? 180 : 0 }} transition={{ duration: 0.3 }} style={{ display: "flex" }}>
              <ChevronDown size={16} />
            </motion.span>
          </motion.button>
        </div>

        <AnimatePresence initial={false}>
          {showMoreWeb && (
            <motion.div
              key="more-web"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.45, ease: "easeInOut" }}
              style={{ overflow: "hidden" }}
            >
              <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 16, marginBottom: 16, paddingTop: 4 }}>
                <ProjectShowcase
                  cardIndex={0}
                  badgeIcon={Globe}
                  badgeLabel="FEATURED WEB APPLICATION"
                  title="Loan EMI Calculator"
                  tag="React 19 · TypeScript · Vite"
                  description="A loan EMI (Equated Monthly Instalment) calculator built with React 19 and TypeScript, structured like a large production codebase — feature modules with clean-architecture layers, dependency injection, a typed English/Hindi localization system and 138 automated tests. Enter an amount, rate and tenure to get the monthly EMI, total interest, total payment, an animated principal-vs-interest chart and a full yearly or monthly repayment schedule, with reducing-balance and flat-rate methods. Every calculation is saved to a searchable history you can reuse, delete with undo or clear. Runs entirely in the browser with no backend; history and preferences live in localStorage. Responsive, accessible and available in light and dark themes."
                  techTags={["React 19", "TypeScript", "Vite", "Clean Architecture", "Dependency Injection", "Strategy Pattern", "i18n (EN/HI)", "Vitest", "Testing Library", "localStorage"]}
                  slides={LOAN_EMI_SLIDES}
                  links={[
                    { label: "GitHub repo", url: "https://github.com/Shabanshaikhramajn/loan_emi_calculator", icon: Github },
                  ]}
                  altPrefix="Loan EMI Calculator"
                  aspectClass="aspect-[1916/961]"
                  openGallery={(images, imgIndex, galleryTitleText) => {
                    setGalleryImages(images);
                    setSelectedImage(imgIndex);
                    setGalleryTitle(galleryTitleText);
                    setGalleryOpen(true);
                  }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {galleryOpen && galleryImages.length > 0 && (
        <ImageGalleryModal
          isOpen={galleryOpen}
          images={galleryImages}
          title={galleryTitle}
          currentIndex={selectedImage}
          setCurrentIndex={setSelectedImage}
          onClose={() => setGalleryOpen(false)}
        />
      )}
    </section>
  );
};

export default Projects;
