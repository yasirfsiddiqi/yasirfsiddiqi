'use client'

import { useState, useEffect, useRef, useCallback } from 'react'

// ═══════════════════════════════════════════════════════════════════════════════
// EDITABLE CONTENT — all copy, numbers, and industry data lives here.
// Non-developers: only edit this block. Keep the structure intact.
// ═══════════════════════════════════════════════════════════════════════════════

// PLACEHOLDER: All testimonial names, businesses, and cities below are FICTIONAL.
// Replace every entry in ALL_TESTIMONIALS with verified real customers before launch.

// PLACEHOLDER: STATS row — replace with real numbers pulled from your dashboard.
const STATS = [
  { value: '1,240+', label: 'Businesses automated' },
  { value: '847K', label: 'Calls answered this year' },
  { value: '186K', label: 'Reviews generated' },
  { value: '312K hrs', label: 'Saved for business owners' },
]

// PLACEHOLDER: URGENCY block — update spotsLeft and deadline weekly.
const URGENCY = {
  spotsLeft: 4,
  weeklyLimit: 12,
  deadline: 'Sunday, May 25',
  setupFeeWaived: 299,
}

// PLACEHOLDER: RECENT_ACTIVATIONS — replace or rotate with real onboarding data.
const RECENT_ACTIVATIONS = [
  "Sarah's Salon (Austin, TX) activated AI Receptionist",
  'Bright Smile Dental (Charlotte, NC) activated AI Receptionist',
  'Iron Peak Fitness (Denver, CO) activated Content Pipeline',
  'Mendes Kitchen (Miami, FL) activated AI Receptionist',
  'Kim & Associates Law (Chicago, IL) activated AI Receptionist',
  'Sparkle Clean Pro (Raleigh, NC) activated Reputation Manager',
  'Hartman Realty Group (Las Vegas, NV) activated AI Receptionist',
  "Brooks BBQ (Nashville, TN) activated Content Pipeline",
  'Garza Lawn & Landscape (San Diego, CA) activated Reputation Manager',
  "Chen's Noodle House (Portland, OR) activated Reputation Manager",
]

const PLANS = {
  receptionist: {
    slug: 'ai-receptionist',
    name: 'AI Receptionist',
    price: 397,
    emoji: '📞',
    tagline: '24/7 call answering & appointment booking',
    features: [
      '500 inbound calls answered per month',
      'Appointment booking with calendar sync',
      'Custom voice & business personality',
      'Hot-lead transfer to your phone',
      'After-hours & overflow coverage',
      'Monthly call analytics report',
    ],
  },
  reputation: {
    slug: 'reputation-manager',
    name: 'Reputation Manager',
    price: 197,
    emoji: '⭐',
    tagline: 'Automated reviews & reputation protection',
    features: [
      'Automated review request sequences (text + email)',
      'AI-drafted responses to all reviews',
      'Negative-review early-warning alerts',
      'Google, Yelp & Facebook monitoring',
      'Review velocity dashboard',
      'Monthly reputation report',
    ],
  },
  content: {
    slug: 'content-pipeline',
    name: 'Content & Social Pipeline',
    price: 297,
    emoji: '📱',
    tagline: 'Done-for-you social media, every week',
    features: [
      '20 on-brand posts per month',
      'Published to IG, FB, Google Business & TikTok',
      'AI captions written in your brand voice',
      'Content calendar & scheduling included',
      'Hashtag strategy & profile optimization',
      'Monthly performance report',
    ],
  },
} as const

type PlanKey = keyof typeof PLANS

// PLACEHOLDER: FICTIONAL testimonials — every name/business/city is invented.
// Replace all entries with verified real customers before going live.
const ALL_TESTIMONIALS: Array<{
  industry: string
  quote: string
  name: string
  business: string
  city: string
  role: string
  plan: string
}> = [
  // Salons & Spas
  {
    industry: 'salons',
    quote:
      "Before Deployd, we'd miss 8–12 calls a day. Now every call gets answered, appointments book themselves, and I stopped losing clients to the salon down the street.",
    name: 'Maria Delgado',
    business: 'Luxe Beauty Studio',
    city: 'Houston, TX',
    role: 'Owner',
    plan: 'AI Receptionist',
  },
  {
    industry: 'salons',
    quote:
      'Setup was 48 hours like they promised. My receptionist used to spend half her day on the phone. Now she actually helps clients.',
    name: 'Tasha Williams',
    business: "Tasha's Curl Bar",
    city: 'Atlanta, GA',
    role: 'Founder',
    plan: 'AI Receptionist',
  },
  {
    industry: 'salons',
    quote:
      "I was nervous customers would hate talking to AI. They don't even know. And our Google rating went from 3.8 to 4.6 in four months.",
    name: 'Jenny Park',
    business: 'Glow Collective Spa',
    city: 'Seattle, WA',
    role: 'Owner',
    plan: 'AI Receptionist',
  },
  // Dental & Medical
  {
    industry: 'dental',
    quote:
      'We had a full-time person just answering phones. Deployd cut that workload by 70% and our after-hours appointment bookings tripled.',
    name: 'Dr. Kevin Osei',
    business: 'Bright Smile Dental',
    city: 'Charlotte, NC',
    role: 'Practice Owner',
    plan: 'AI Receptionist',
  },
  {
    industry: 'dental',
    quote:
      'HIPAA compliance was my first question. Their team walked me through it before I signed up. Zero concerns.',
    name: 'Dr. Priya Nair',
    business: 'Nair Family Medicine',
    city: 'Plano, TX',
    role: 'Physician',
    plan: 'AI Receptionist',
  },
  {
    industry: 'dental',
    quote:
      "Our front desk was drowning. Now the AI handles scheduling and we've filled 23% more appointment slots in the first 60 days.",
    name: 'Sandra Ruiz',
    business: 'Westside Pediatric Dentistry',
    city: 'Phoenix, AZ',
    role: 'Practice Manager',
    plan: 'AI Receptionist',
  },
  // Restaurants
  {
    industry: 'restaurants',
    quote:
      'We were losing reservations every Friday night because the line was busy. Deployd fixed that in two days. Revenue is up $4,200 this month.',
    name: 'Carlos Mendes',
    business: 'Mendes Kitchen',
    city: 'Miami, FL',
    role: 'Owner',
    plan: 'AI Receptionist',
  },
  {
    industry: 'restaurants',
    quote:
      'Our Google reviews went from 42 to 118 in three months. We did not change the food. We just started asking.',
    name: 'Amy Chen',
    business: "Chen's Noodle House",
    city: 'Portland, OR',
    role: 'Co-owner',
    plan: 'Reputation Manager',
  },
  {
    industry: 'restaurants',
    quote:
      'The social posts look like we hired a real content team. My Instagram used to be dead. Now it brings in new customers every week.',
    name: 'Jamal Brooks',
    business: 'Brooks BBQ & Smokehouse',
    city: 'Nashville, TN',
    role: 'Owner',
    plan: 'Content & Social Pipeline',
  },
  // Gyms & Fitness
  {
    industry: 'gyms',
    quote:
      "We weren't posting on social for months. Deployd launched us back — we added 34 new members from Instagram in 6 weeks.",
    name: 'Ryan Torres',
    business: 'Iron Peak Fitness',
    city: 'Denver, CO',
    role: 'Owner',
    plan: 'Content & Social Pipeline',
  },
  {
    industry: 'gyms',
    quote:
      'Our content looks like a premium brand now. Clients comment on it constantly. It costs less than one month of a social media intern.',
    name: 'Kezia Adeyemi',
    business: 'Elevate Functional Fitness',
    city: 'Dallas, TX',
    role: 'Head Coach',
    plan: 'Content & Social Pipeline',
  },
  {
    industry: 'gyms',
    quote:
      'Membership inquiries from social doubled in 90 days. I do zero work for it. They just handle it.',
    name: 'Marc Lefevre',
    business: 'CrossCity Training',
    city: 'Austin, TX',
    role: 'Owner',
    plan: 'Content & Social Pipeline',
  },
  // Law Offices
  {
    industry: 'law',
    quote:
      "Missing a call from a potential client means missing a case — maybe $5,000. Deployd pays for itself the first week.",
    name: 'Robert Kim',
    business: 'Kim & Associates Law',
    city: 'Chicago, IL',
    role: 'Managing Partner',
    plan: 'AI Receptionist',
  },
  {
    industry: 'law',
    quote:
      'Hot-lead transfer is the killer feature. When a serious client calls after hours, it rings me directly. Nothing falls through.',
    name: 'Elena Santos',
    business: 'Santos Family Law',
    city: 'San Antonio, TX',
    role: 'Attorney',
    plan: 'AI Receptionist',
  },
  {
    industry: 'law',
    quote:
      'Setup was completely hands-off. I answered a few questions about our practice areas and it was live 48 hours later.',
    name: 'David Okafor',
    business: 'Okafor Injury Law',
    city: 'Columbus, OH',
    role: 'Founding Attorney',
    plan: 'AI Receptionist',
  },
  // Real Estate
  {
    industry: 'realestate',
    quote:
      "Buyers call at 10pm. I used to miss half those leads. Now every call gets answered and the appointment books itself.",
    name: 'Lisa Hartman',
    business: 'Hartman Realty Group',
    city: 'Las Vegas, NV',
    role: 'Broker',
    plan: 'AI Receptionist',
  },
  {
    industry: 'realestate',
    quote:
      'My Google Business reviews went from 11 to 67 in four months. That alone generates two or three referrals a month.',
    name: 'Tony Vasquez',
    business: 'Vasquez Premier Homes',
    city: 'Tampa, FL',
    role: 'Realtor',
    plan: 'Reputation Manager',
  },
  {
    industry: 'realestate',
    quote:
      "The AI handles intake questions perfectly. By the time I talk to a lead, they've already told it their budget and timeline.",
    name: 'Christine Wu',
    business: 'Wu Properties',
    city: 'Sacramento, CA',
    role: 'Agent',
    plan: 'AI Receptionist',
  },
  // Cleaning Services
  {
    industry: 'cleaning',
    quote:
      'I was buying Google ads and had no reviews. Deployd fixed the reviews problem in 30 days. Now I rank organically and spend less on ads.',
    name: 'Patricia Moore',
    business: 'Sparkle Clean Pro',
    city: 'Raleigh, NC',
    role: 'Owner',
    plan: 'Reputation Manager',
  },
  {
    industry: 'cleaning',
    quote:
      'We grew from 12 to 31 recurring clients in 90 days. Reputation Manager and the Receptionist together — nothing slips through.',
    name: 'Miguel Ortega',
    business: 'Ortega Home Services',
    city: 'Albuquerque, NM',
    role: 'Founder',
    plan: 'AI Receptionist + Reputation Manager',
  },
  {
    industry: 'cleaning',
    quote:
      'My rating went from 3.9 to 4.7. New clients say they chose me over competitors because of my reviews. That is real ROI.',
    name: 'Diane Chu',
    business: "Chu's Green Clean",
    city: 'Minneapolis, MN',
    role: 'Owner',
    plan: 'Reputation Manager',
  },
  // Landscaping
  {
    industry: 'landscaping',
    quote:
      "Spring is chaos for us. Deployd answers every call in peak season so I don't lose jobs to competitors while I'm on a mower.",
    name: 'James Whitfield',
    business: 'Whitfield Landscaping',
    city: 'Kansas City, MO',
    role: 'Owner',
    plan: 'Reputation Manager',
  },
  {
    industry: 'landscaping',
    quote:
      'I had 8 Google reviews. Now I have 74, and my average went from 4.0 to 4.8. Homeowners check that before they ever call.',
    name: 'Eddie Garza',
    business: 'Garza Lawn & Landscape',
    city: 'San Diego, CA',
    role: 'Owner',
    plan: 'Reputation Manager',
  },
  {
    industry: 'landscaping',
    quote:
      'We were terrible at following up after jobs. Deployd automates the whole sequence — reviews, referral asks, everything.',
    name: 'Karen Bell',
    business: "Bell's Outdoor Design",
    city: 'Orlando, FL',
    role: 'Owner',
    plan: 'Reputation Manager',
  },
]

interface IndustryConfig {
  label: string
  emoji: string
  heroPain: string
  heroSub: string
  lossStatement: string
  lossAmount: string
  problemCards: Array<{ emoji: string; title: string; body: string }>
  recommendedPlan: PlanKey
  testimonialFilter: string
  faqAdditions: Array<{ q: string; a: string }>
}

const INDUSTRY_DATA: Record<string, IndustryConfig> = {
  salons: {
    label: 'Salons & Spas',
    emoji: '💅',
    heroPain: 'Stop losing bookings to a phone you can\'t pick up mid-blowout.',
    heroSub:
      'Deployd builds a 24/7 AI receptionist for your salon in 48 hours — answering calls, booking appointments, and growing your reviews automatically.',
    lossStatement: 'Salons missing just 5 calls per day lose an average of',
    lossAmount: '$3,200/month',
    problemCards: [
      {
        emoji: '📵',
        title: "Missed calls while you're mid-service",
        body: "You can't pick up while you're with a client. That caller books your competitor 60% of the time.",
      },
      {
        emoji: '📆',
        title: 'No-shows with no warning',
        body: 'Clients ghost and you have no automated follow-up. That chair sits empty and earns zero.',
      },
      {
        emoji: '⭐',
        title: 'Zero review requests sent this week',
        body: 'Happy clients need a nudge. Unhappy ones never do. Your rating is drifting without you noticing.',
      },
      {
        emoji: '📱',
        title: 'Instagram dead for three weeks',
        body: 'New clients check your social before they book. A dead profile sends them somewhere else.',
      },
    ],
    recommendedPlan: 'receptionist',
    testimonialFilter: 'salons',
    faqAdditions: [
      {
        q: 'Can the AI handle service menus and pricing questions?',
        a: 'Yes — we configure it with your full service menu, pricing, and policies. It answers exactly the way your best receptionist would.',
      },
      {
        q: 'What booking software does it integrate with?',
        a: 'Vagaro, Fresha, Square Appointments, Mindbody, Acuity, Booksy, StyleSeat, and more. We handle the integration during setup.',
      },
    ],
  },
  dental: {
    label: 'Dental & Medical',
    emoji: '🦷',
    heroPain: "Your phones ring off the hook. Half those calls hit voicemail. A patient who hits voicemail calls the next practice.",
    heroSub:
      'Deployd builds a HIPAA-aware AI receptionist for your practice — answering 24/7, booking appointments, and handling intake automatically.',
    lossStatement: 'Medical practices missing 10 calls a day lose an estimated',
    lossAmount: '$8,400/month',
    problemCards: [
      {
        emoji: '📵',
        title: 'After-hours calls going to voicemail',
        body: '67% of patients will not leave a message. They call the next practice on their search results.',
      },
      {
        emoji: '📋',
        title: 'Staff spending hours on scheduling',
        body: 'Your front desk is on the phone 40% of the day. That time costs you in burnout and errors.',
      },
      {
        emoji: '⭐',
        title: 'No review request process',
        body: 'Patients trust you but you never ask. Competitors with worse doctors outrank you on Google.',
      },
      {
        emoji: '🔄',
        title: 'Manual appointment reminders',
        body: 'No-show rates average 23% without automated reminders. Every empty slot is pure lost revenue.',
      },
    ],
    recommendedPlan: 'receptionist',
    testimonialFilter: 'dental',
    faqAdditions: [
      {
        q: 'Is this HIPAA compliant?',
        a: 'Yes. We do not store protected health information in the AI system. Call handling is designed to be HIPAA-aware and we walk every medical client through compliance configurations during setup. We provide documentation for your records.',
      },
      {
        q: 'Can it integrate with Dentrix, Eaglesoft, or Kareo?',
        a: 'We integrate with Dentrix, Eaglesoft, Open Dental, Kareo, Athenahealth, and most major practice management systems. We configure the integration during setup — you do not touch a thing.',
      },
    ],
  },
  restaurants: {
    label: 'Restaurants',
    emoji: '🍽️',
    heroPain: 'Friday at 6pm, your phone is ringing, your staff is slammed, and reservations are being lost.',
    heroSub:
      'Deployd builds a 24/7 AI host for your restaurant — taking reservations, answering questions, and building your reputation automatically.',
    lossStatement: 'Restaurants losing just 8 reservation calls a night leave an average of',
    lossAmount: '$4,800/month',
    problemCards: [
      {
        emoji: '📵',
        title: 'Missed reservations during the dinner rush',
        body: "Your staff can't answer during service. That party books OpenTable at your competitor.",
      },
      {
        emoji: '⭐',
        title: 'Reviews going unanswered for weeks',
        body: 'A negative review with no response looks worse than the review itself. You have no time to monitor.',
      },
      {
        emoji: '📱',
        title: 'Social media is basically dead',
        body: 'Food content drives walk-ins. An empty Instagram tells a diner you are not proud of your food.',
      },
      {
        emoji: '🔔',
        title: 'No review request after a great meal',
        body: 'Happy diners do not review unless asked. You are leaving your reputation entirely to chance.',
      },
    ],
    recommendedPlan: 'receptionist',
    testimonialFilter: 'restaurants',
    faqAdditions: [
      {
        q: 'Can the AI take reservations and waitlist requests?',
        a: 'Yes — we configure it to book reservations, take party size and name, and sync with OpenTable, Resy, or your existing system. It can also quote wait times if you provide them.',
      },
      {
        q: 'Can it answer questions about the menu, allergens, and hours?',
        a: 'Absolutely. We load your full menu, allergen info, hours, and seasonal changes. It handles the same questions your host would.',
      },
    ],
  },
  gyms: {
    label: 'Gyms & Fitness',
    emoji: '💪',
    heroPain: 'Your social is dead, your Google page is stale, and new members are choosing studios with a better digital presence.',
    heroSub:
      'Deployd builds a full content and social pipeline for your gym — 20 on-brand posts per month, published everywhere, done for you.',
    lossStatement: 'Gyms losing members to better-marketed competitors lose an average of',
    lossAmount: '$2,900/month',
    problemCards: [
      {
        emoji: '📱',
        title: "Instagram hasn't been updated in weeks",
        body: 'New members research you online before visiting. A dead social account signals a dying gym.',
      },
      {
        emoji: '⭐',
        title: '5 Google reviews, competitors have 200',
        body: "Star ratings are the first thing people see. You're losing the SEO race to gyms with worse equipment.",
      },
      {
        emoji: '📞',
        title: 'Membership inquiries going unanswered',
        body: "Someone contacts you about joining. If you don't respond within the hour, they join somewhere else.",
      },
      {
        emoji: '📊',
        title: 'No idea what is driving new members',
        body: 'Without analytics, you are guessing at your marketing. Content with tracking shows you exactly what works.',
      },
    ],
    recommendedPlan: 'content',
    testimonialFilter: 'gyms',
    faqAdditions: [
      {
        q: 'What kind of content will you create for a gym?',
        a: 'Transformation posts, workout tips, trainer spotlights, class schedules, member milestones, motivational content, and local community posts — all in your brand voice.',
      },
      {
        q: 'Can I post to TikTok and Reels too?',
        a: 'Yes. We publish to Instagram, Facebook, Google Business Profile, and TikTok. Video content requires your footage — we script and caption it. Static posts are fully produced by us.',
      },
    ],
  },
  law: {
    label: 'Law Offices',
    emoji: '⚖️',
    heroPain: "A missed call from a personal injury client is a missed case worth $5,000 to $50,000. Your phone doesn't ring twice.",
    heroSub:
      'Deployd builds a 24/7 AI intake receptionist for your firm — qualifying leads, booking consultations, and transferring hot cases directly to you.',
    lossStatement: 'Law firms missing evening and weekend calls lose cases worth an average of',
    lossAmount: '$12,000/month',
    problemCards: [
      {
        emoji: '📵',
        title: 'Evening calls going to voicemail',
        body: 'Clients in crisis call after hours. When they hit voicemail, they call the next attorney. That case is gone.',
      },
      {
        emoji: '🔥',
        title: 'No hot-lead transfer for urgent cases',
        body: 'Not every call is equal. A contingency case worth $30K needs to reach you immediately.',
      },
      {
        emoji: '⭐',
        title: 'Competitors have 10× your Google reviews',
        body: 'Legal clients search Google before calling anyone. Firms with 50+ reviews get the call. You are not in the running.',
      },
      {
        emoji: '📋',
        title: 'Slow intake losing you cases',
        body: 'Every minute between first contact and signed intake is a window for the client to sign with a competitor.',
      },
    ],
    recommendedPlan: 'receptionist',
    testimonialFilter: 'law',
    faqAdditions: [
      {
        q: 'Can the AI qualify leads and run intake questions?',
        a: 'Yes — we configure it with your intake criteria: practice areas, jurisdiction, case type. It asks the right questions and routes qualified leads to your calendar or directly to your phone.',
      },
      {
        q: 'What about attorney-client privilege and confidentiality?',
        a: 'The AI handles initial intake — name, contact, general case description — the same information your receptionist would collect. We configure it to avoid soliciting privileged details until you are on the call.',
      },
    ],
  },
  realestate: {
    label: 'Real Estate',
    emoji: '🏠',
    heroPain: "Buyers call at 9pm about a listing. You're unavailable. By morning, they've already toured it with another agent.",
    heroSub:
      'Deployd builds a 24/7 AI agent for your real estate business — answering inquiries, booking showings, and building your reputation automatically.',
    lossStatement: 'Agents missing evening and weekend inquiries lose an average of',
    lossAmount: '$6,500/month',
    problemCards: [
      {
        emoji: '📵',
        title: 'Listing inquiries going unanswered after 6pm',
        body: '83% of real estate buyers start their search after business hours. If you are not answering, a competitor is.',
      },
      {
        emoji: '📅',
        title: 'Showing requests buried in email',
        body: 'A buyer ready to schedule gets frustrated waiting. They book with an agent who responds in 5 minutes.',
      },
      {
        emoji: '⭐',
        title: 'Your review count is lagging',
        body: 'Agents with 100+ Google reviews get 4× more inquiries. Every satisfied client you do not ask is a missed review.',
      },
      {
        emoji: '🏃',
        title: 'Leads cooling between contact and follow-up',
        body: '78% of clients hire the agent who contacts them first. Manual follow-up is simply too slow.',
      },
    ],
    recommendedPlan: 'receptionist',
    testimonialFilter: 'realestate',
    faqAdditions: [
      {
        q: 'Can the AI answer questions about specific listings?',
        a: 'Yes — we connect it to your listing data and it answers price, beds/baths, status, and showing availability questions. Hot prospects get transferred directly to you.',
      },
      {
        q: 'Can it integrate with my CRM (Follow Up Boss, kvCORE, etc.)?',
        a: 'Yes. We integrate with Follow Up Boss, kvCORE, Lofty, BoomTown, Chime, and most major real estate CRMs. Every lead captured gets logged automatically.',
      },
    ],
  },
  cleaning: {
    label: 'Cleaning Services',
    emoji: '🧹',
    heroPain: 'You do great work. But homeowners searching for a cleaner choose based on reviews — and yours are not there.',
    heroSub:
      'Deployd automates your review process, answers every call, and handles follow-ups — so your reputation grows while you are on the job.',
    lossStatement: 'Cleaning businesses losing jobs to better-reviewed competitors lose an average of',
    lossAmount: '$2,100/month',
    problemCards: [
      {
        emoji: '⭐',
        title: 'Competitors have 200 reviews. You have 14.',
        body: 'Reviews are the #1 factor homeowners use to choose a cleaner. You are invisible in local search.',
      },
      {
        emoji: '📵',
        title: 'Quote requests going unanswered during jobs',
        body: 'You cannot take calls while you are cleaning. That lead goes to the next Google result.',
      },
      {
        emoji: '🔄',
        title: 'No follow-up after each job',
        body: 'Most repeat bookings happen when clients are happy right after service. Zero follow-up means zero repeat business.',
      },
      {
        emoji: '😤',
        title: 'One bad review, no response',
        body: 'A negative review with no response loses you 22% of readers. You are not watching yours.',
      },
    ],
    recommendedPlan: 'reputation',
    testimonialFilter: 'cleaning',
    faqAdditions: [
      {
        q: 'How does the review request work exactly?',
        a: 'After each job, Deployd sends an automated text or email sequence to your client, personalized with your business name and linking directly to your Google Business profile. Response rates average 28–35%.',
      },
      {
        q: 'What scheduling tools does it integrate with?',
        a: 'Jobber, HouseCall Pro, Launch27, Connecteam, and most field service management platforms. Setup takes under 48 hours.',
      },
    ],
  },
  landscaping: {
    label: 'Landscaping',
    emoji: '🌿',
    heroPain: "Spring rush: your crew is full, your phone is ringing, and you're losing new jobs because you can't answer calls from the job site.",
    heroSub:
      'Deployd answers your calls, collects job details, and builds your reputation online — so spring rush does not mean spring chaos.',
    lossStatement: 'Landscaping businesses missing calls during peak season lose an average of',
    lossAmount: '$3,600/month',
    problemCards: [
      {
        emoji: '📵',
        title: 'Missing calls from job sites',
        body: 'You are running equipment. The phone rings. A $2,000 job goes to voicemail and then to your competitor.',
      },
      {
        emoji: '⭐',
        title: 'Only 9 reviews despite 200 happy clients',
        body: 'Homeowners Google landscapers before calling anyone. Without reviews, you do not show up.',
      },
      {
        emoji: '📞',
        title: 'Quoting over the phone eating your time',
        body: 'Initial intake, service area, job type — the AI collects all of this so you show up to quote, not to explain basics.',
      },
      {
        emoji: '📉',
        title: 'No off-season lead capture',
        body: 'Fall and winter call volume drops but leads are still there. Without automation, they evaporate before spring.',
      },
    ],
    recommendedPlan: 'reputation',
    testimonialFilter: 'landscaping',
    faqAdditions: [
      {
        q: 'Can the AI collect job details before I call the customer back?',
        a: 'Yes — we configure it to ask service type, property size, zip code, and best callback time. By the time you return the call, you have everything needed to quote.',
      },
      {
        q: 'What if I am seasonal — do I pay year-round?',
        a: 'No contracts ever. Cancel or pause anytime. Most landscaping clients keep Reputation Manager active year-round and add the Receptionist in spring. You control it month to month.',
      },
    ],
  },
}

const INDUSTRY_TILES = [
  { key: 'salons', label: 'Salons & Spas', emoji: '💅' },
  { key: 'dental', label: 'Dental & Medical', emoji: '🦷' },
  { key: 'restaurants', label: 'Restaurants', emoji: '🍽️' },
  { key: 'gyms', label: 'Gyms & Fitness', emoji: '💪' },
  { key: 'law', label: 'Law Offices', emoji: '⚖️' },
  { key: 'realestate', label: 'Real Estate', emoji: '🏠' },
  { key: 'cleaning', label: 'Cleaning Services', emoji: '🧹' },
  { key: 'landscaping', label: 'Landscaping', emoji: '🌿' },
]

interface FaqItem {
  q: string
  a: string
  cta?: { label: string; href: string }
}

const BASE_FAQ: FaqItem[] = [
  {
    q: "What if it doesn't work for my business?",
    a: 'Every plan includes a 30-day money-back guarantee. If you are not seeing results in the first month, we refund the full amount — no questions asked.',
  },
  {
    q: 'Will my customers know they are talking to AI?',
    a: 'Most do not, and those who do do not mind. We configure the voice, tone, and name to match your brand. It introduces itself as your business, handles calls professionally, and transfers anything it cannot handle directly to you. Custom voice options are included.',
  },
  {
    q: 'Do I need to be technical to get started?',
    a: 'No. You answer a few questions about your business when you sign up. We configure everything — integrations, voice, scripts, booking rules — and you are live in 48 hours. You do not touch a setting.',
  },
  {
    q: 'How does it integrate with my booking software or CRM?',
    a: 'We integrate with Vagaro, Fresha, Square Appointments, Mindbody, Acuity, Jobber, HouseCall Pro, Follow Up Boss, Kareo, Dentrix, OpenTable, and dozens more. Setup is included in all plans.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Yes. No contracts, ever. Month-to-month. Cancel from your dashboard with one click. No cancellation fees, no fine print.',
  },
  {
    q: 'How fast will I be live?',
    a: '48 hours from completing onboarding. Most businesses are live the same day. We handle the entire setup — you just show up to a working system.',
  },
  {
    q: 'Is my data secure?',
    a: 'All data is encrypted in transit and at rest (AES-256). SOC 2 compliant, GDPR-ready. For medical and dental clients, systems are configured to be HIPAA-aware. We never sell your data or your customers\' data.',
  },
  {
    q: 'What if I want to talk to a human first?',
    a: 'You can book a free 20-minute call with our team — no pitch, just a walkthrough. But most owners sign up directly because the plans are clear, the price is fixed, and the guarantee removes all risk.',
    cta: { label: 'Book a 20-min demo →', href: '#demo' },
  },
]

// ═══════════════════════════════════════════════════════════════════════════════
// COMPONENT
// ═══════════════════════════════════════════════════════════════════════════════

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={`transition-transform duration-200 shrink-0 ${open ? 'rotate-180' : ''}`}
    >
      <path d="M5 7.5l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0 mt-0.5">
      <circle cx="8" cy="8" r="8" fill="#c4520a" opacity="0.12" />
      <path d="M5 8.5l2 2 4-4" stroke="#c4520a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function RiskReversal() {
  return (
    <div className="flex flex-wrap justify-center gap-x-5 gap-y-1.5 text-sm text-gray-500">
      {['30-day money-back guarantee', 'No contracts', 'Cancel anytime', 'Free setup (normally $299)'].map((t) => (
        <span key={t} className="flex items-center gap-1.5">
          <span className="text-[#c4520a]">✓</span> {t}
        </span>
      ))}
    </div>
  )
}

export default function DeploydHomepage() {
  const [industry, setIndustry] = useState<string | null>(null)
  const [faqOpen, setFaqOpen] = useState<Record<number, boolean>>({})
  const [tickerIdx, setTickerIdx] = useState(0)
  const [tickerVisible, setTickerVisible] = useState(true)
  const [stickyVisible, setStickyVisible] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const heroRef = useRef<HTMLDivElement>(null)

  // Advance the recent-activations ticker every 3 s with a fade
  useEffect(() => {
    const interval = setInterval(() => {
      setTickerVisible(false)
      setTimeout(() => {
        setTickerIdx((i) => (i + 1) % RECENT_ACTIVATIONS.length)
        setTickerVisible(true)
      }, 300)
    }, 3500)
    return () => clearInterval(interval)
  }, [])

  // Show sticky CTA after scrolling past hero
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setStickyVisible(!entry.isIntersecting),
      { threshold: 0 },
    )
    if (heroRef.current) observer.observe(heroRef.current)
    return () => observer.disconnect()
  }, [])

  const data = industry ? INDUSTRY_DATA[industry] : null
  const recommendedPlanKey: PlanKey = data?.recommendedPlan ?? 'receptionist'
  const recommendedPlan = PLANS[recommendedPlanKey]

  const heroPain = data?.heroPain ?? 'Stop losing customers to a phone that never gets answered.'
  const heroSub =
    data?.heroSub ??
    'Deployd builds custom AI automation for your local service business — configured for your industry, running 24/7, one subscription. No contracts.'

  const visibleTestimonials = ALL_TESTIMONIALS.filter(
    (t) => data === null || t.industry === data.testimonialFilter,
  ).slice(0, 3)

  const faqItems: FaqItem[] = [
    ...(data?.faqAdditions ?? []),
    ...BASE_FAQ,
  ]

  const toggleFaq = useCallback((i: number) => {
    setFaqOpen((prev) => ({ ...prev, [i]: !prev[i] }))
  }, [])

  const handleIndustrySelect = useCallback((key: string) => {
    setIndustry((prev) => (prev === key ? null : key))
  }, [])

  // CTA href helper
  const ctaHref = (planSlug: string) => `#signup-${planSlug}`

  return (
    <div className="min-h-screen bg-white font-sans">

      {/* ── NAV ─────────────────────────────────────────────────────── */}
      <nav className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 shrink-0" aria-label="Deployd home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://www.deploydai.com/assets/logo.png"
              alt="Deployd"
              className="h-8 w-auto"
              onError={(e) => {
                // Fallback if logo fails to load
                const el = e.currentTarget as HTMLImageElement
                el.style.display = 'none'
                const sibling = el.nextElementSibling as HTMLElement | null
                if (sibling) sibling.style.display = 'flex'
              }}
            />
            <span
              className="hidden text-xl font-bold text-[#c4520a] tracking-tight"
              aria-hidden="true"
            >
              deployd
            </span>
          </a>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
            <a href="#plans" className="hover:text-[#c4520a] transition-colors">Plans</a>
            <a href="#proof" className="hover:text-[#c4520a] transition-colors">Results</a>
            <a href="#faq" className="hover:text-[#c4520a] transition-colors">FAQ</a>
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={ctaHref(recommendedPlan.slug)}
              className="bg-[#c4520a] hover:bg-[#a34309] text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
            >
              Start Now — ${recommendedPlan.price}/mo
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen((o) => !o)}
            className="md:hidden p-2 text-gray-600 hover:text-[#c4520a]"
            aria-label="Toggle menu"
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
              {mobileMenuOpen ? (
                <path d="M5 5l12 12M17 5L5 17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              ) : (
                <>
                  <path d="M3 6h16M3 11h16M3 16h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </>
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-100 bg-white px-4 py-4 flex flex-col gap-4">
            <a href="#plans" className="text-sm font-medium text-gray-700" onClick={() => setMobileMenuOpen(false)}>Plans & Pricing</a>
            <a href="#proof" className="text-sm font-medium text-gray-700" onClick={() => setMobileMenuOpen(false)}>Results</a>
            <a href="#faq" className="text-sm font-medium text-gray-700" onClick={() => setMobileMenuOpen(false)}>FAQ</a>
            <a
              href={ctaHref(recommendedPlan.slug)}
              className="bg-[#c4520a] text-white text-sm font-semibold px-4 py-3 rounded-lg text-center"
              onClick={() => setMobileMenuOpen(false)}
            >
              Start Now — ${recommendedPlan.price}/mo
            </a>
          </div>
        )}
      </nav>

      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section className="bg-white pt-12 pb-16 md:pt-16 md:pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">

            {/* Left: copy */}
            <div>
              <div className="inline-flex items-center gap-2 bg-[#fef3ec] border border-[#f4c9a8] text-[#c4520a] text-xs font-semibold px-3 py-1.5 rounded-full mb-6 tracking-wide uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-[#c4520a] animate-pulse" />
                Live in 48 hours · No contracts
              </div>

              <h1
                key={heroPain}
                className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-5 transition-opacity duration-200"
              >
                {heroPain}
              </h1>

              <p
                key={heroSub}
                className="text-lg text-gray-600 leading-relaxed mb-8 transition-opacity duration-200"
              >
                {heroSub}
              </p>

              {/* Primary CTA */}
              <a
                href={ctaHref(recommendedPlan.slug)}
                className="inline-flex items-center gap-2 bg-[#c4520a] hover:bg-[#a34309] text-white text-lg font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 mb-4"
              >
                {recommendedPlan.emoji} Start Now — ${recommendedPlan.price}/mo
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <path d="M4 9h10M9 4l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>

              {/* Trust micro-strip */}
              <div ref={heroRef} className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-500 mb-8">
                {['No contracts', 'Cancel anytime', 'Live in 48 hours', '30-day money-back guarantee'].map((t) => (
                  <span key={t} className="flex items-center gap-1">
                    <span className="text-[#c4520a] font-bold">·</span> {t}
                  </span>
                ))}
              </div>

              {/* Industry selector */}
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
                  Select your industry to personalize this page
                </p>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {INDUSTRY_TILES.map(({ key, label, emoji }) => (
                    <button
                      key={key}
                      onClick={() => handleIndustrySelect(key)}
                      className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 text-xs font-semibold transition-all duration-150 cursor-pointer ${
                        industry === key
                          ? 'border-[#c4520a] bg-[#fef3ec] text-[#c4520a] shadow-sm'
                          : 'border-gray-200 bg-white text-gray-600 hover:border-[#c4520a] hover:text-[#c4520a]'
                      }`}
                    >
                      <span className="text-2xl leading-none">{emoji}</span>
                      <span className="leading-tight text-center">{label}</span>
                    </button>
                  ))}
                  <button
                    onClick={() => handleIndustrySelect('')}
                    className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 text-xs font-semibold transition-all duration-150 cursor-pointer ${
                      industry === ''
                        ? 'border-[#c4520a] bg-[#fef3ec] text-[#c4520a] shadow-sm'
                        : 'border-gray-200 bg-white text-gray-600 hover:border-[#c4520a] hover:text-[#c4520a]'
                    }`}
                  >
                    <span className="text-2xl leading-none">🏢</span>
                    <span className="leading-tight text-center">Other</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right: live-feel activity tile */}
            <div className="lg:sticky lg:top-24">
              <div className="bg-gray-950 rounded-2xl p-6 shadow-2xl border border-gray-800">
                {/* Header */}
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <p className="text-gray-400 text-xs font-medium uppercase tracking-widest">Deployd Dashboard</p>
                    <p className="text-white text-sm font-semibold mt-0.5">Live activity</p>
                  </div>
                  <span className="flex items-center gap-1.5 text-emerald-400 text-xs font-semibold">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Live
                  </span>
                </div>

                {/* Stats tiles — PLACEHOLDER: replace with real live numbers */}
                <div className="grid grid-cols-2 gap-3 mb-5">
                  {[
                    { emoji: '📞', label: 'Calls answered today', value: '247', delta: '+12 this hour' },
                    { emoji: '📅', label: 'Appts booked today', value: '83', delta: '+6 this hour' },
                    { emoji: '⭐', label: 'Reviews requested', value: '129', delta: 'this week' },
                    { emoji: '📱', label: 'Posts published', value: '41', delta: 'this week' },
                  ].map(({ emoji, label, value, delta }) => (
                    <div key={label} className="bg-gray-900 rounded-xl p-4 border border-gray-800">
                      <div className="text-lg mb-1">{emoji}</div>
                      <div className="text-2xl font-bold text-white">{value}</div>
                      <div className="text-gray-400 text-xs mt-0.5">{label}</div>
                      <div className="text-[#c4520a] text-xs mt-1 font-medium">{delta}</div>
                    </div>
                  ))}
                </div>

                {/* Recent activation ticker */}
                <div className="bg-gray-900 rounded-xl p-3.5 border border-gray-800 min-h-[52px] flex items-center">
                  <div
                    className={`transition-opacity duration-300 ${tickerVisible ? 'opacity-100' : 'opacity-0'}`}
                  >
                    <p className="text-gray-400 text-xs font-medium mb-0.5">🔔 Just activated</p>
                    <p className="text-white text-sm font-medium">{RECENT_ACTIVATIONS[tickerIdx]}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── COST OF WAITING ─────────────────────────────────────────── */}
      <section className="bg-gray-950 py-16 md:py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[#c4520a] text-xs font-semibold uppercase tracking-widest mb-3">The cost of waiting</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-4">
              {data
                ? `Every week you wait, ${data.label.toLowerCase()} like yours leave money on the table.`
                : 'Every week you wait, your competitors are taking your customers.'}
            </h2>
            {data && (
              <p className="text-gray-400 text-lg">
                {data.lossStatement}{' '}
                <span className="text-white font-bold">{data.lossAmount}</span> in lost revenue.
              </p>
            )}
          </div>

          <div
            key={industry ?? 'default'}
            className="grid sm:grid-cols-2 gap-4 mb-6 transition-opacity duration-200"
          >
            {(data?.problemCards ?? [
              { emoji: '📵', title: 'Missed calls every single day', body: 'Every unanswered call during business hours is a customer that booked your competitor instead.' },
              { emoji: '⭐', title: 'Reputation growing stale', body: 'Without an automated review process, happy customers stay silent. Unhappy ones always find the review form.' },
              { emoji: '📱', title: 'Social presence non-existent', body: 'Local customers check your Instagram before they call. Dead profiles lose you before you ever get a chance.' },
              { emoji: '🔄', title: 'Zero follow-up system', body: 'Leads go cold, repeat clients drift away, and referrals never get asked — because no one has time to chase them manually.' },
            ]).map(({ emoji, title, body }) => (
              <div
                key={title}
                className="bg-gray-900 border border-gray-800 rounded-xl p-5"
              >
                <div className="text-2xl mb-3">{emoji}</div>
                <h3 className="text-white font-semibold text-base mb-1.5">{title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>

          {/* Contrast card */}
          <div className="bg-[#c4520a] rounded-2xl p-6 md:p-8 text-white text-center">
            <p className="text-lg font-bold mb-2">
              ✅ With Deployd — all of this is handled automatically. Live. 24/7.
            </p>
            <p className="text-white/80 text-sm">
              Calls answered. Reviews requested. Follow-ups sent. Posts published. You run your business. We run the machine.
            </p>
          </div>
        </div>
      </section>

      {/* ── MECHANISM: 3 STEPS ──────────────────────────────────────── */}
      <section className="bg-white py-16 md:py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[#c4520a] text-xs font-semibold uppercase tracking-widest mb-3">How it works</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Three steps. That is all.</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                step: '1',
                emoji: '🎯',
                title: 'Pick your plan',
                body: 'Clear pricing, fixed monthly rate, no quote calls. Choose the plan that fits your business — or bundle all three. What you see is what you pay.',
              },
              {
                step: '2',
                emoji: '⚙️',
                title: 'We configure it for your industry in 48 hours',
                body: 'You answer a few questions. We handle everything — voice, scripts, integrations, booking rules. You do zero setup work.',
              },
              {
                step: '3',
                emoji: '♾️',
                title: 'It runs forever. We maintain it.',
                body: 'No learning curve. No surprise bills. No new software to manage. Your system runs on autopilot and we keep it current — included.',
              },
            ].map(({ step, emoji, title, body }) => (
              <div key={step} className="relative bg-gray-50 rounded-2xl p-7 border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#c4520a] text-white text-sm font-bold shrink-0">
                    {step}
                  </span>
                  <span className="text-2xl">{emoji}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>

          <p className="text-center mt-10 text-gray-500 text-sm">
            Zero setup work for you · No learning curve · No contracts
          </p>
        </div>
      </section>

      {/* ── SOCIAL PROOF ────────────────────────────────────────────── */}
      <section id="proof" className="bg-gray-50 border-y border-gray-100 py-16 md:py-20 px-4">
        <div className="max-w-6xl mx-auto">

          {/* Stats row — PLACEHOLDER: replace with real live numbers */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-14">
            {STATS.map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-1">{value}</div>
                <div className="text-gray-500 text-sm">{label}</div>
              </div>
            ))}
          </div>

          {/* Section header */}
          <div className="text-center mb-10">
            <p className="text-[#c4520a] text-xs font-semibold uppercase tracking-widest mb-3">Real results</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              {data ? `What ${data.label.toLowerCase()} owners say` : 'What business owners say'}
            </h2>
          </div>

          {/* Testimonials — PLACEHOLDER: all FICTIONAL, replace before launch */}
          <div
            key={industry ?? 'default'}
            className="grid md:grid-cols-3 gap-6 mb-10 transition-opacity duration-200"
          >
            {(visibleTestimonials.length > 0
              ? visibleTestimonials
              : ALL_TESTIMONIALS.slice(0, 3)
            ).map(({ quote, name, business, city, role, plan }) => (
              <div
                key={name}
                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col"
              >
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} width="16" height="16" viewBox="0 0 16 16" fill="#f59e0b" aria-hidden="true">
                      <path d="M8 1l1.8 3.6L14 5.4l-3 2.9.7 4.1L8 10.4 4.3 12.4l.7-4.1-3-2.9 4.2-.8z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 text-sm leading-relaxed flex-1 mb-5">
                  &ldquo;{quote}&rdquo;
                </p>
                <div className="border-t border-gray-100 pt-4">
                  <p className="text-gray-900 font-semibold text-sm">{name}</p>
                  <p className="text-gray-500 text-xs">{role}, {business}</p>
                  <p className="text-gray-400 text-xs">{city}</p>
                  <span className="inline-block mt-2 text-xs font-medium text-[#c4520a] bg-[#fef3ec] px-2 py-0.5 rounded-full">
                    {plan}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Recent activation ticker (wide) */}
          <div className="bg-white border border-gray-100 rounded-xl px-5 py-4 flex items-center justify-between shadow-sm">
            <div
              className={`transition-opacity duration-300 ${tickerVisible ? 'opacity-100' : 'opacity-0'}`}
            >
              <span className="text-gray-400 text-sm mr-2">🔔</span>
              <span className="text-gray-700 text-sm font-medium">{RECENT_ACTIVATIONS[tickerIdx]}</span>
              <span className="text-gray-400 text-xs ml-2">· just now</span>
            </div>
            <span className="text-[#c4520a] text-xs font-semibold shrink-0 ml-4 hidden sm:block">Live feed</span>
          </div>
        </div>
      </section>

      {/* ── PRICING ─────────────────────────────────────────────────── */}
      <section id="plans" className="bg-white py-16 md:py-20 px-4">
        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-4">
            <p className="text-[#c4520a] text-xs font-semibold uppercase tracking-widest mb-3">Pricing</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              One price. Everything included.
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              Bundle all three for <strong className="text-gray-900">$891/mo</strong> and you get a fully automated business — calls, reviews, and content handled. Or start with the plan your business needs most.
            </p>
          </div>

          {/* Risk reversal banner */}
          <div className="my-8 bg-[#fef3ec] border border-[#f4c9a8] rounded-xl px-5 py-3.5 text-center">
            <RiskReversal />
          </div>

          {/* Plan cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {(Object.entries(PLANS) as [PlanKey, typeof PLANS[PlanKey]][]).map(([key, plan]) => {
              const isRecommended = key === recommendedPlanKey
              return (
                <div
                  key={key}
                  className={`relative rounded-2xl border-2 p-7 flex flex-col transition-shadow ${
                    isRecommended
                      ? 'border-[#c4520a] shadow-xl shadow-[#c4520a]/10'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {isRecommended && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                      <span className="bg-[#c4520a] text-white text-xs font-bold px-4 py-1.5 rounded-full whitespace-nowrap">
                        {data ? `Recommended for ${data.label}` : 'Most Popular'}
                      </span>
                    </div>
                  )}

                  <div className="text-3xl mb-3">{plan.emoji}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{plan.name}</h3>
                  <p className="text-gray-500 text-sm mb-5">{plan.tagline}</p>

                  <div className="mb-6">
                    <span className="text-4xl font-bold text-gray-900">${plan.price}</span>
                    <span className="text-gray-500 text-sm">/mo</span>
                  </div>

                  <ul className="space-y-2.5 flex-1 mb-7">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-gray-700">
                        <CheckIcon />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={ctaHref(plan.slug)}
                    className={`block text-center font-bold py-3.5 rounded-xl transition-colors text-sm ${
                      isRecommended
                        ? 'bg-[#c4520a] hover:bg-[#a34309] text-white shadow-lg hover:shadow-xl'
                        : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                    }`}
                  >
                    Start {plan.name} — ${plan.price}/mo
                  </a>
                </div>
              )
            })}
          </div>

          {/* Bundle upsell */}
          <div className="bg-gray-950 rounded-2xl p-7 md:p-9 text-white flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-2xl">🚀</span>
                <h3 className="text-xl font-bold">Bundle: All Three Plans</h3>
              </div>
              <p className="text-gray-400 text-sm mb-2">
                Calls answered · Reviews automated · Content published · Everything running on autopilot.
              </p>
              <p className="text-gray-500 text-xs">
                Individually: $891/mo · <span className="text-emerald-400 font-semibold">Bundle saves $0/mo + full priority support</span>
              </p>
            </div>
            <div className="text-center shrink-0">
              <div className="text-4xl font-bold mb-1">$891<span className="text-xl text-gray-400 font-normal">/mo</span></div>
              <a
                href={ctaHref('bundle')}
                className="inline-block bg-[#c4520a] hover:bg-[#a34309] text-white font-bold px-7 py-3.5 rounded-xl transition-colors mt-2 whitespace-nowrap"
              >
                Activate All Three
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── URGENCY / SCARCITY ─────────────────────────────────────── */}
      <section className="bg-[#fef3ec] border-y border-[#f4c9a8] py-10 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="text-3xl mb-3">⏳</div>
          {/* PLACEHOLDER: update URGENCY.spotsLeft and URGENCY.deadline weekly */}
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
            {URGENCY.spotsLeft} spots left this week.
          </h2>
          <p className="text-gray-700 text-base mb-2">
            We only onboard {URGENCY.weeklyLimit} new businesses per week to keep quality high and ensure every setup is
            done right. {URGENCY.spotsLeft} spots remain for the week of {URGENCY.deadline}.
          </p>
          <p className="text-[#c4520a] font-semibold text-sm mb-6">
            Activate by {URGENCY.deadline} and we waive the ${URGENCY.setupFeeWaived} setup fee.
          </p>
          <a
            href={ctaHref(recommendedPlan.slug)}
            className="inline-flex items-center gap-2 bg-[#c4520a] hover:bg-[#a34309] text-white font-bold px-8 py-4 rounded-xl text-lg shadow-lg transition-all"
          >
            Claim Your Spot — ${recommendedPlan.price}/mo
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M4 9h10M9 4l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <p className="text-gray-500 text-xs mt-4">30-day money-back guarantee · No contracts · Cancel anytime</p>
        </div>
      </section>

      {/* ── FAQ ─────────────────────────────────────────────────────── */}
      <section id="faq" className="bg-white py-16 md:py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-[#c4520a] text-xs font-semibold uppercase tracking-widest mb-3">FAQ</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Every question. Answered straight.</h2>
          </div>

          <div className="space-y-2">
            {faqItems.map((item, i) => (
              <div
                key={i}
                className="border border-gray-200 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(i)}
                  className="w-full flex items-center justify-between gap-4 text-left px-5 py-4 hover:bg-gray-50 transition-colors"
                  aria-expanded={!!faqOpen[i]}
                >
                  <span className="font-semibold text-gray-900 text-sm">{item.q}</span>
                  <ChevronIcon open={!!faqOpen[i]} />
                </button>
                {faqOpen[i] && (
                  <div className="px-5 pb-5 pt-1 text-gray-600 text-sm leading-relaxed border-t border-gray-100">
                    {item.a}
                    {'cta' in item && item.cta && (
                      <a
                        href={item.cta.href}
                        className="inline-block mt-3 text-[#c4520a] font-semibold hover:underline"
                      >
                        {item.cta.label}
                      </a>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA STACK ─────────────────────────────────────────── */}
      <section className="bg-gray-950 py-16 md:py-24 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-[#c4520a] text-xs font-semibold uppercase tracking-widest mb-4">Ready to automate?</p>
          <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-5">
            Your business, running itself.
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            {data
              ? `Built for ${data.label.toLowerCase()}. Live in 48 hours. No contracts.`
              : 'Built for your industry. Live in 48 hours. No contracts.'}
          </p>

          <a
            href={ctaHref(recommendedPlan.slug)}
            className="inline-flex items-center gap-2 bg-[#c4520a] hover:bg-[#a34309] text-white text-xl font-bold px-10 py-5 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-200 mb-6"
          >
            {recommendedPlan.emoji} Start Now — ${recommendedPlan.price}/mo
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M4 10h12M10 4l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>

          <div className="mb-8">
            <RiskReversal />
          </div>

          {/* Demo fallback — secondary path, visible here only */}
          <a
            href="#demo"
            id="demo"
            className="text-gray-500 hover:text-gray-300 text-sm underline-offset-4 hover:underline transition-colors"
          >
            Still want to talk first? Book a free 20-min call →
          </a>
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────────────── */}
      <footer className="bg-black border-t border-gray-900 py-10 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://www.deploydai.com/assets/logo.png"
              alt="Deployd"
              className="h-7 w-auto"
              onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none' }}
            />
            <span className="text-gray-500 text-sm">© {new Date().getFullYear()} Deployd AI. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-6 text-gray-600 text-xs">
            <a href="/privacy" className="hover:text-gray-400 transition-colors">Privacy Policy</a>
            <a href="/terms" className="hover:text-gray-400 transition-colors">Terms of Service</a>
            <a href="mailto:hello@deploydai.com" className="hover:text-gray-400 transition-colors">hello@deploydai.com</a>
          </div>
        </div>
      </footer>

      {/* ── STICKY CTA BAR ──────────────────────────────────────────── */}
      <div
        className={`fixed bottom-0 inset-x-0 z-50 transition-transform duration-300 ${
          stickyVisible ? 'translate-y-0' : 'translate-y-full'
        }`}
        aria-hidden={!stickyVisible}
      >
        <div className="bg-gray-950 border-t border-gray-800 px-4 py-3 shadow-2xl">
          <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
            <div className="hidden sm:block">
              <p className="text-white text-sm font-semibold">{recommendedPlan.name}</p>
              <p className="text-gray-400 text-xs">{recommendedPlan.tagline}</p>
            </div>
            <div className="flex items-center gap-3 ml-auto">
              <span className="text-white text-xs hidden sm:block">
                <span className="text-gray-400">from</span>{' '}
                <span className="font-bold">${recommendedPlan.price}/mo</span>
              </span>
              <a
                href={ctaHref(recommendedPlan.slug)}
                className="bg-[#c4520a] hover:bg-[#a34309] text-white text-sm font-bold px-6 py-2.5 rounded-lg transition-colors whitespace-nowrap"
              >
                Start Now — ${recommendedPlan.price}/mo
              </a>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}
