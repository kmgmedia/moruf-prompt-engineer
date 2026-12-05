import {
  Bell,
  CalendarCheck,
  CalendarClock,
  CreditCard,
  Database,
  Link2,
  Lock,
  Monitor,
  Scissors,
  Server,
  ShieldCheck,
  Smartphone,
  Users,
  Wallet,
} from "lucide-react";

export const EKOYA_URL = "https://www.ekoya.com.ng/";
export const EKOYA_DEMO_URL = "https://www.ekoya.com.ng/demo";

export const problemItems = [
  "Bookings arrive by phone calls and WhatsApp messages while stylists have their hands in a client's hair",
  "Two customers get promised the same stylist at the same time",
  "No-shows cost a whole slot, with nothing collected to cover it",
  "Walk-ins and booked customers are tracked in different places, so the day never matches reality",
  "Every stylist has different services, prices and hours, and paper diaries can't keep up",
  "Home-service visits need travel time and fees that are easy to forget",
];

export const solutionItems = [
  "Share one booking link on WhatsApp, Instagram, TikTok or Google",
  "Let customers pick a service, stylist and a genuinely free time, with no app to download",
  "Keep online bookings and walk-ins on one calendar that refuses double bookings",
  "Take an optional deposit through Paystack, paid straight into the salon's own account",
  "Send email confirmations, reminders and phone alerts automatically",
  "See revenue, no-shows, busy stylists and regular customers on a reports page",
];

export const keyFeatures = [
  {
    title: "Public Booking Page Per Salon (and Per Stylist)",
    description:
      "Each salon gets its own link, plus a link for each stylist. Customers choose a service, options like size and length, a stylist and a free time in six short steps on their phone.",
  },
  {
    title: "Double-Booking Protection in the Database",
    description:
      "Availability checks run in Postgres, not only in the browser. A booking or walk-in that would overlap another appointment is refused, and the owner is told exactly who already has that time.",
  },
  {
    title: "Per-Stylist Pricing, Hours and Time Off",
    description:
      "Senior and junior stylists can charge different prices for the same service, keep their own working hours, and block days off so nobody can book them.",
  },
  {
    title: "Paystack Deposits That Go to the Salon",
    description:
      "Salons can require a ₦500–₦5,000 deposit. The time is held for 15 minutes while the customer pays, the money lands in the salon's Paystack subaccount, and refunds follow clear rules for cancellations and no-shows.",
  },
  {
    title: "Home Service With Areas, Fees and Travel Time",
    description:
      "Salons list the areas they travel to, each with its own fee and travel time. The travel time after a home visit is kept free automatically.",
  },
  {
    title: "Automatic Emails, Reminders and Phone Alerts",
    description:
      "Customers get a confirmation, a reminder the day before and 3 hours before, and a link to move or cancel. Owners and stylists get Web Push alerts for every new, moved or cancelled booking.",
  },
  {
    title: "Roles for Owners, Managers and Stylists",
    description:
      "Owners invite stylists by link. Stylists see only their own bookings, customers and profile, enforced by row-level security in the database.",
  },
  {
    title: "Subscriptions and Admin Console",
    description:
      "Salons pay ₦3,500 a month by card or bank transfer through Paystack. A private admin console, protected by password plus authenticator code, tracks salon setup, payments, email delivery and marketer referrals.",
  },
];

export const howItWorksSteps = [
  {
    step: "01",
    title: "Salon Sets Up in Minutes",
    description:
      "The owner signs up with email or Google, and a setup wizard adds services, stylists and opening hours.",
    icon: Scissors,
  },
  {
    step: "02",
    title: "Shares One Link",
    description:
      "The booking link (or a printed QR code on the mirror) goes on WhatsApp status, Instagram bio and Google profile.",
    icon: Link2,
  },
  {
    step: "03",
    title: "Customer Books Without Calling",
    description:
      "The customer picks a service, stylist and a free time, and pays a deposit if the salon asks for one.",
    icon: Smartphone,
  },
  {
    step: "04",
    title: "Booking Is Checked and Saved",
    description:
      "A secure Edge Function checks for bots, then the database confirms the time is still free before saving it.",
    icon: ShieldCheck,
  },
  {
    step: "05",
    title: "Everyone Is Notified",
    description:
      "The customer gets an email; the owner and the booked stylist get a phone alert. Reminders follow automatically.",
    icon: Bell,
  },
  {
    step: "06",
    title: "Salon Runs the Day",
    description:
      "Walk-ins, \"Running late\" notices and completed or no-show visits are handled from one calendar, which feeds the reports.",
    icon: CalendarCheck,
  },
];

export const operationsFlow = [
  {
    phase: "For the Customer",
    icon: Smartphone,
    steps: [
      "Opens the salon's link, no app to download",
      "Sees real prices and only genuinely free times",
      "Books, pays a deposit if needed, gets an email",
      "Moves or cancels online, up to 2 hours before",
    ],
  },
  {
    phase: "For the Salon",
    icon: CalendarClock,
    steps: [
      "Online bookings and walk-ins in one calendar",
      "Phone alert for every new, moved or cancelled booking",
      "Running late notices sent to waiting customers",
      "Reports: revenue, no-shows, stylists, regulars",
    ],
  },
  {
    phase: "For the Business",
    icon: Wallet,
    steps: [
      "Paystack subscriptions by card or bank transfer",
      "Admin console for salon setup and support",
      "Marketer referral links with commission tracking",
      "Error reporting and analytics in production",
    ],
  },
];

export const architectureLayers = [
  {
    layer: "Client Layer",
    color: "bg-blue-500/10 border-blue-500/30",
    textColor: "text-blue-400",
    icon: Monitor,
    components: [
      "React 19 + TypeScript (Vite)",
      "Tailwind CSS v4",
      "Installable PWA + Service Worker",
      "Public Booking Pages",
      "Owner & Stylist Dashboard",
      "Admin Console",
    ],
  },
  {
    layer: "Edge Layer",
    color: "bg-primary/10 border-primary/30",
    textColor: "text-primary",
    icon: Server,
    components: [
      "Supabase Edge Functions (Deno)",
      "Cloudflare Turnstile",
      "Paystack Payments & Webhooks",
      "Email Outbox + Web Push",
      "Vercel Link Previews",
    ],
  },
  {
    layer: "Data Layer",
    color: "bg-green-500/10 border-green-500/30",
    textColor: "text-green-400",
    icon: Database,
    components: [
      "Supabase Postgres",
      "Row-Level Security",
      "Booking Integrity Checks",
      "Realtime Updates",
      "Scheduled Reminder Jobs",
    ],
  },
];

export const edgeFunctions = [
  {
    method: "EDGE",
    endpoint: "create-booking",
    description: "Bot-checked public booking, deposit holds and Paystack checkout",
    color: "bg-green-500/10 text-green-400 border-green-500/20",
  },
  {
    method: "EDGE",
    endpoint: "manage-booking",
    description: "Customers move or cancel their own booking from a private link",
    color: "bg-green-500/10 text-green-400 border-green-500/20",
  },
  {
    method: "CRON",
    endpoint: "notify",
    description: "Sends confirmations, reminders, refunds and phone alerts from an outbox",
    color: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  },
  {
    method: "EDGE",
    endpoint: "billing",
    description: "Paystack subscriptions, bank-transfer payments and the payment webhook",
    color: "bg-green-500/10 text-green-400 border-green-500/20",
  },
  {
    method: "EDGE",
    endpoint: "payouts",
    description: "Creates Paystack subaccounts so deposits go straight to the salon or stylist",
    color: "bg-green-500/10 text-green-400 border-green-500/20",
  },
  {
    method: "EDGE",
    endpoint: "send-staff-invite",
    description: "Invites a stylist to create their own login",
    color: "bg-green-500/10 text-green-400 border-green-500/20",
  },
];

export const reliabilityPoints = [
  {
    title: "Rules Enforced in the Database",
    description:
      "Double bookings, deposit changes and hidden services are blocked by Postgres functions and triggers, so a bug in the interface can't break the calendar.",
    icon: Lock,
  },
  {
    title: "Row-Level Security Everywhere",
    description:
      "Every table is protected per salon and per role. Stylists only see their own work, and admins need a two-step sign-in before the database treats them as admins.",
    icon: ShieldCheck,
  },
  {
    title: "Built for Nigerian Payments",
    description:
      "Card, bank transfer and USSD through Paystack, with deposits paid directly into each salon's own subaccount and no booking commission taken.",
    icon: CreditCard,
  },
  {
    title: "Made for Busy Phones",
    description:
      "Installable on iPhone and Android, works on slow connections, never caches stale app code, and booking links show the salon's name and logo when shared on WhatsApp.",
    icon: Users,
  },
];

export const impactItems = [
  "Live in production at ekoya.com.ng, open for salons and barbers to sign up and subscribe online",
  "Salon owners stop answering booking calls and DMs during appointments",
  "Double bookings are blocked before they happen, for online bookings and walk-ins",
  "Deposits give salons protection against no-shows, paid into their own account",
  "Owners see real numbers: revenue, no-show rate and revenue per stylist",
  "Complete SaaS: subscriptions, admin console, referral programme and support tools",
];

export const implementationItems = [
  "31 Postgres migrations covering bookings, roles, payments and admin tools",
  "Availability and overlap checks in SQL functions shared by online bookings and walk-ins",
  "15-minute booking holds while a customer pays a Paystack deposit",
  "Notification outbox processed by a scheduled Edge Function (email + Web Push)",
  "Google sign-in, staff invite links and two-step admin authentication",
  "Installable PWA, Sentry error reporting and cookieless analytics",
  "SEO and social link previews for every salon's booking page",
];

export const tools = [
  "React 19",
  "TypeScript",
  "Vite",
  "Tailwind CSS v4",
  "Supabase (Postgres + Auth)",
  "Supabase Edge Functions",
  "Paystack",
  "Cloudflare Turnstile",
  "Web Push + PWA",
  "Sentry",
  "Vercel",
];

export const takeaways = [
  {
    title: "Talk to Users Before Writing Code",
    description:
      "Ekoya started with conversations with salon owners running 4, 8 and 15 stylists. Walk-ins, chair renting, home service and per-stylist prices all came from those conversations, not guesses.",
  },
  {
    title: "Put the Important Rules Where They Can't Be Skipped",
    description:
      "Moving booking rules into the database made double bookings impossible from any screen, including future ones.",
  },
  {
    title: "Local Context Is a Feature",
    description:
      "Bank transfer payments, deposits paid to the salon, WhatsApp-friendly links and naira pricing matter more to Nigerian salons than another generic feature.",
  },
  {
    title: "Shipping Is Only the Start",
    description:
      "Running a live SaaS means billing, support mode for helping salons set up, error monitoring, and a release process that reaches every phone without stale versions.",
  },
];

export const screenshots = [
  {
    label: "Owner Dashboard",
    description:
      "Today's bookings, expected revenue, team capacity and who's up next.",
    image: "/projects/ekoya/demo-dashboard.png",
  },
  {
    label: "Calendar",
    description:
      "Online bookings and walk-ins in one view, one column per stylist.",
    image: "/projects/ekoya/demo-calendar.png",
  },
  {
    label: "Reports",
    description:
      "Revenue, calls avoided, no-show rate, revenue per stylist and popular services.",
    image: "/projects/ekoya/demo-reports.png",
  },
  {
    label: "Customer Booking Page (Mobile)",
    description:
      "Customers choose a service with real prices and durations. No app needed.",
    image: "/projects/ekoya/booking-mobile.png",
  },
];

export const screenshotNote =
  "Screenshots are from Ekoya's public demo salon. No real customer data is shown.";
