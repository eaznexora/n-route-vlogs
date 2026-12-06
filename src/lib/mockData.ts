import type { UpdateCategory, UpdateSeverity } from "@/models/Update";
import type { VideoSeries } from "@/models/Video";
import type { ViewerTipType } from "@/models/ViewerTip";

export interface UpdateItem {
  _id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  category: UpdateCategory;
  severity: UpdateSeverity;
  location: string;
  corridor: string;
  imageUrl?: string;
  youtubeVideoId?: string;
  isFeatured: boolean;
  isPinnedTicker: boolean;
  published: boolean;
  publishedAt: string;
}

export interface VideoItem {
  _id: string;
  title: string;
  youtubeId: string;
  description: string;
  series: VideoSeries;
  routeTag: string;
  thumbnailUrl: string;
  duration: string;
  views: number;
  isFeatured: boolean;
  publishedAt: string;
  episodeTag?: string;
  thumbHeadline?: string;
  thumbSubtext?: string;
  progressPercent?: number;
}

export interface SeriesShowcaseItem {
  id: string;
  title: VideoSeries;
  subtitle: string;
  episodesCount: string;
  accentColor: string;
  badgeText: string;
}

export interface CorridorRouteItem {
  id: string;
  name: string;
  shortLabel: string;
  routeTag: string;
  origin: string;
  destination: string;
  distance: string;
  driveTime: string;
  roadStatus: "Smooth" | "Peak Traffic" | "Ghat Fog";
  tollEstimate: string;
  cngNotes: string;
  keyCheckpoints: string[];
  summary: string;
}

export const BRAND_INFO = {
  name: "N-Route Vlogs",
  handle: "@N-Routevlogs",
  tagline: "REAL DRIVES • REAL EARNINGS • REAL STORIES",
  youtubeUrl: "https://youtube.com/@N-Routevlogs",
  subscribers: "1.48K+",
  totalVideos: "283+",
  corridorsCount: "4",
};

export const UPDATE_CATEGORIES: ReadonlyArray<"All" | UpdateCategory> = [
  "All",
  "Mumbai Traffic & Gridlock",
  "Driver & Earning Alerts",
  "Street Stories",
  "Outstation Highway Updates",
];

export const CORRIDOR_OPTIONS: ReadonlyArray<string> = [
  "All Corridors",
  "Mumbai Local",
  "Mumbai → Pune",
  "Mumbai → Nashik",
  "Mumbai → Goa",
];

export const MOCK_UPDATES: UpdateItem[] = [
  {
    _id: "upd-01",
    title:
      "WEH JVLR Flyover Bottleneck: Expect 35-Min Crawl Southbound Before 10:30 AM",
    slug: "weh-jvlr-flyover-southbound-morning-crawl",
    summary:
      "Metro girder work + merging buses from Jogeshwari East have stacked Western Express Highway southbound from Goregaon Hub Mall down to Andheri.",
    content: `If you are logging in early from Borivali, Kandivali, or Malad for Airport T2 or BKC drops, budget an extra 30 to 40 minutes on Western Express Highway southbound between 8:30 AM and 10:30 AM.

Field Notes from Today's Morning Shift:
1. Merging bottleneck starts right after Oberoi Mall and worsens at JVLR junction where eastbound commuter buses cross two lanes.
2. For BKC & Lower Parel riders, exiting early onto SV Road at Jogeshwari or taking Link Road via Andheri West saves roughly 12–15 minutes when app ETAs spike past 45 mins.
3. Terminal 2 (CSMIA) drop lane has stricter 3-minute standing enforcement by traffic marshals — drop cleanly at Departure Pillar 4 and exit towards Sahar Elevated Road without waiting for return pings inside the bay.`,
    category: "Mumbai Traffic & Gridlock",
    severity: "critical",
    location: "Western Express Highway, Jogeshwari–Andheri",
    corridor: "Mumbai Local",
    imageUrl: "/images/thumbnails/weh-gridlock.jpg",
    youtubeVideoId: "mock-weh-gridlock",
    isFeatured: true,
    isPinnedTicker: true,
    published: true,
    publishedAt: "2026-12-06T09:15:00+05:30",
  },
  {
    _id: "upd-02",
    title:
      "Atal Setu (MTHL) + Expressway Connector: Real Toll & Time Saving for Pune Trips",
    slug: "atal-setu-pune-expressway-toll-time-math",
    summary:
      "Tested the Sewri–Chirle–Expressway run at 6:15 AM: 28 minutes saved from South Mumbai, plus exact FASTag & CNG refill stops before Khalapur.",
    content: `For outstation Mumbai → Pune bookings originating from Colaba, Worli, Dadar, or Lower Parel, Atal Setu via Sewri continues to beat the Vashi–Sion-Panvel stretch during peak hours.

Driver Breakdown:
• Sewri to Chirle interchange took 19 minutes flat at 80–90 km/h cruise.
• From Chirle, joining the Mumbai–Pune Expressway via Palaspe avoids the entire Kalamboli container-yard choke point.
• CNG Tip: Top up full tank at Mahanagar Gas near Wadala Truck Terminal or Panvel Kalamboli before climbing Khopoli / Lonavala ghat — pressure drops at highway pumps on Sunday evenings.
• Always confirm Atal Setu toll inclusion clearly with the passenger on intercity trips before crossing the Sewri gantry.`,
    category: "Outstation Highway Updates",
    severity: "high",
    location: "Atal Setu (MTHL) → Chirle → Pune Expressway",
    corridor: "Mumbai → Pune",
    imageUrl: "/images/thumbnails/pune-expressway.jpg",
    youtubeVideoId: "mock-pune-atalsetu",
    isFeatured: true,
    isPinnedTicker: true,
    published: true,
    publishedAt: "2026-12-05T19:40:00+05:30",
  },
  {
    _id: "upd-03",
    title:
      "Day 29 Shift Reality: Why Logging In at 3 PM Changed My Ola/Uber/Rapido Split",
    slug: "day-29-shift-reality-3pm-login-earnings-split",
    summary:
      "Full 11-hour late-afternoon to post-midnight log across Navi Mumbai, Thane, and Powai — gross fares, platform deductions, CNG cost, and net take-home.",
    content: `Everyone asks if the 3:00 PM to 2:00 AM shift beats the 7:00 AM morning rush. On Day 29 of the 30-Day Shift Challenge, I tested a pure late-shift login starting from Vashi–Turbhe across to Powai and Bandra.

Key Takeaways from the Wheel:
• 3:00 PM – 5:30 PM was slow for airport runs, so short Rapido & Uber Auto/Go hops kept the meter moving around Vashi and Nerul.
• 6:15 PM – 10:30 PM delivered strong corporate surge from BKC, Mindspace Airoli, and Hiranandani Powai without morning school-bus bottlenecks.
• Post 11:30 PM, Airport T2 Arrivals and Bandra–Andheri night drops offered clean roads and 18+ km/kg CNG mileage.
• Net lesson: Don't chase dead-km repositioning between Navi Mumbai and SoBo after 9 PM unless an airport trip pulls you west.`,
    category: "Driver & Earning Alerts",
    severity: "normal",
    location: "CSMT • Vashi • Powai • BKC",
    corridor: "Mumbai Local",
    imageUrl: "/images/thumbnails/day-30-shift.jpg",
    youtubeVideoId: "mock-day29-shift",
    isFeatured: true,
    isPinnedTicker: true,
    published: true,
    publishedAt: "2026-12-05T11:20:00+05:30",
  },
  {
    _id: "upd-04",
    title:
      "Kasara Ghat Fog & Heavy Truck Slow-Lane Advisory After 11 PM (NH-160)",
    slug: "kasara-ghat-night-fog-truck-advisory-nh160",
    summary:
      "Dense visibility patches near Igatpuri tunnel exit and slow multi-axle climb on New Kasara Ghat. Stick to middle lane and keep fog lamps ready.",
    content: `Night outstation drivers heading on the Mumbai → Nashik corridor should expect patchy mist between Kasara foothills and Igatpuri after 11:00 PM.

Highway Checklist:
• Avoid blind overtakes on the uphill curves near the old check-post; heavy container trucks crawl at 15–20 km/h in the left lane.
• Padgha to Shahapur surface has uneven expansion joints — keep speed controlled at 70 km/h on wet stretches.
• Best midnight chai & CNG halt: Shahapur highway plaza before the ghat climb begins.`,
    category: "Outstation Highway Updates",
    severity: "high",
    location: "Kasara Ghat • Igatpuri • NH-160",
    corridor: "Mumbai → Nashik",
    imageUrl: "/images/thumbnails/kasara-ghat.jpg",
    isFeatured: false,
    isPinnedTicker: true,
    published: true,
    publishedAt: "2026-12-04T22:10:00+05:30",
  },
  {
    _id: "upd-05",
    title:
      "Saki Naka & Marol Naka Metro Feeder Chaos: Best Drop Points for Riders",
    slug: "saki-naka-marol-naka-drop-points-guide",
    summary:
      "Auto-rickshaw queues and signal spillover near Saki Naka junction are locking cabs for 20+ minutes. Here is the clean 200-meter walkaround drop.",
    content: `Saki Naka signal during evening peak (6:30 PM – 9:00 PM) remains one of Mumbai's toughest gridlock traps for cab drivers.

Practical Street Strategy:
• If a rider agrees, dropping 150 meters before the main junction near the Marol Metro staircase saves both driver and rider 15 minutes of static idling.
• Watch out for two-wheeler blind spots filtering from the left near Andheri–Kurla Road subway.`,
    category: "Street Stories",
    severity: "normal",
    location: "Saki Naka & Andheri–Kurla Road",
    corridor: "Mumbai Local",
    imageUrl: "/images/thumbnails/weh-gridlock.jpg",
    isFeatured: false,
    isPinnedTicker: false,
    published: true,
    publishedAt: "2026-12-03T18:05:00+05:30",
  },
  {
    _id: "upd-06",
    title:
      "NH-66 Mumbai–Goa Concrete Patchwork Status: Panvel to Chiplun Update",
    slug: "nh66-mumbai-goa-panvel-chiplun-road-update",
    summary:
      "Four-lane concreting is fast around Mangaon and Mahad, but 3 diversion chokepoints remain near Indapur and Kashedi approach.",
    content: `Planning an outstation Goa or Konkan cab run via NH-66? Early 4:30 AM departure from Panvel/Kalamboli makes all the difference.

Corridor Notes:
• Panvel → Vadkhal → Nagothane flows smoothly except single-lane bridge approaches.
• Kashedi Tunnel bypass cuts out the toughest ghat hairpin bends and saves nearly 25 minutes on clear weekdays.
• Watch for sudden speed-breakers at village market crossings near Sangameshwar.`,
    category: "Outstation Highway Updates",
    severity: "normal",
    location: "Panvel • Mangaon • Kashedi • Chiplun",
    corridor: "Mumbai → Goa",
    imageUrl: "/images/thumbnails/pune-expressway.jpg",
    isFeatured: false,
    isPinnedTicker: false,
    published: true,
    publishedAt: "2026-12-02T14:30:00+05:30",
  },
];

export const MOCK_VIDEOS: VideoItem[] = [
  {
    _id: "vid-01",
    title: "30 DAYS FINAL REPORT: Total Earnings, CNG & Real Cab Profit!",
    youtubeId: "mock-day30-finale",
    description:
      "30-day Ola, Uber & Rapido Mumbai shift finale — complete 30-day sheet, total kilometres driven, CNG bills, maintenance cut, and actual cash saved.",
    series: "30 Days Shift Challenge",
    routeTag: "Mumbai Local",
    thumbnailUrl: "/images/thumbnails/day-30-shift.jpg",
    duration: "21:14",
    views: 54200,
    isFeatured: true,
    publishedAt: "2026-12-06T12:00:00+05:30",
    episodeTag: "DAY 30/30 FINALE",
    thumbHeadline: "30 DAYS FINAL REPORT",
    thumbSubtext: "Kya Cab Mein Paisa Bachta Hai?",
    progressPercent: 72,
  },
  {
    _id: "vid-02",
    title: "DAY 29/30: Kya 3 PM Login Karna Badi Galti Thi? | Mumbai Shift",
    youtubeId: "mock-day29-shift",
    description:
      "Testing a 3:00 PM login across Navi Mumbai, Powai, and Bandra with live Ola, Uber, and Rapido earnings, CNG expenses, and midnight Airport T2 trips.",
    series: "30 Days Shift Challenge",
    routeTag: "Mumbai Local",
    thumbnailUrl: "/images/thumbnails/day-30-shift.jpg",
    duration: "18:42",
    views: 42800,
    isFeatured: false,
    publishedAt: "2026-12-05T20:00:00+05:30",
    episodeTag: "DAY 29/30",
    thumbHeadline: "DAY 29/30: 3 PM Shift Reality",
    thumbSubtext: "Navi Mumbai → Bandra Midnight Run",
    progressPercent: 45,
  },
  {
    _id: "vid-03",
    title: "FRIDAY DAY SHIFT: 20% OFF Commission Reality & Peak Hour Fare",
    youtubeId: "mock-earnings-sheet",
    description:
      "Zero clickbait — showing every single trip payout, Friday commission offer math, CNG pump receipt, and actual cash in hand after 12 hours.",
    series: "Engineer's Earnings & Toll Math",
    routeTag: "Mumbai Local",
    thumbnailUrl: "/images/thumbnails/weh-gridlock.jpg",
    duration: "16:08",
    views: 58900,
    isFeatured: false,
    publishedAt: "2026-12-01T18:30:00+05:30",
    episodeTag: "EARNINGS LOG",
    thumbHeadline: "FRIDAY DAY SHIFT: 20% OFF",
    thumbSubtext: "Asli Commission & Net Bachat",
    progressPercent: 85,
  },
  {
    _id: "vid-04",
    title: "Mumbai Peak Hour Gridlock: WEH to BKC in Heavy Morning Rush",
    youtubeId: "mock-weh-gridlock",
    description:
      "Surviving bumper-to-bumper Western Express Highway traffic, smart SV Road cut-offs, and honest meter math during a 2-hour rush.",
    series: "Peak Hour Mumbai Gridlock",
    routeTag: "Mumbai Local",
    thumbnailUrl: "/images/thumbnails/weh-gridlock.jpg",
    duration: "14:15",
    views: 31500,
    isFeatured: false,
    publishedAt: "2026-12-03T19:00:00+05:30",
    episodeTag: "GRIDLOCK REPORT",
    thumbHeadline: "WEH JAM: 90 MINS STUCK!",
    thumbSubtext: "JVLR Se BKC Shortcut Test",
    progressPercent: 30,
  },
  {
    _id: "vid-05",
    title: "Mumbai → Pune via Atal Setu & Lonavala Ghat | Outstation Cab Run",
    youtubeId: "mock-pune-atalsetu",
    description:
      "Early morning airport pickup straight to Pune Baner via Atal Setu, Khalapur food mall break, and finding a return ride back to Mumbai.",
    series: "Outstation: Pune • Nashik • Goa",
    routeTag: "Mumbai → Pune",
    thumbnailUrl: "/images/thumbnails/pune-expressway.jpg",
    duration: "22:34",
    views: 39200,
    isFeatured: false,
    publishedAt: "2026-11-28T17:00:00+05:30",
    episodeTag: "PUNE EXPRESSWAY",
    thumbHeadline: "MUMBAI → PUNE VIA ATAL SETU",
    thumbSubtext: "Toll Math + Return Ride Mil Gaya?",
    progressPercent: 60,
  },
  {
    _id: "vid-06",
    title: "Kasara Ghat Fog & Steep Climb: Mumbai to Nashik Intercity Run",
    youtubeId: "mock-nashik-kasara",
    description:
      "Driving a corporate drop from Thane to Nashik through Shahapur and Kasara Ghat with real highway tips for cabbies.",
    series: "Outstation: Pune • Nashik • Goa",
    routeTag: "Mumbai → Nashik",
    thumbnailUrl: "/images/thumbnails/kasara-ghat.jpg",
    duration: "19:50",
    views: 24700,
    isFeatured: false,
    publishedAt: "2026-11-24T21:00:00+05:30",
    episodeTag: "KASARA GHAT",
    thumbHeadline: "KASARA GHAT MIST DRIVE",
    thumbSubtext: "Thane Se Nashik CNG & Toll Guide",
    progressPercent: 18,
  },
];

export const SERIES_SHOWCASE: SeriesShowcaseItem[] = [
  {
    id: "series-1",
    title: "30 Days Shift Challenge",
    subtitle:
      "30 consecutive shifts testing morning, 3 PM & midnight logins across MMR.",
    episodesCount: "30 Episodes",
    accentColor: "#FACC15",
    badgeText: "FLAGSHIP",
  },
  {
    id: "series-2",
    title: "Engineer's Earnings & Toll Math",
    subtitle:
      "Trip-by-trip gross fare, commission deductions, CNG bills & real cash profit.",
    episodesCount: "65+ Episodes",
    accentColor: "#DC2626",
    badgeText: "DATA LOGS",
  },
  {
    id: "series-3",
    title: "Peak Hour Mumbai Gridlock",
    subtitle:
      "Navigating WEH, Saki Naka, Sion & BKC rush with practical driver detours.",
    episodesCount: "48+ Episodes",
    accentColor: "#2563EB",
    badgeText: "STREET INTEL",
  },
  {
    id: "series-4",
    title: "Outstation: Pune • Nashik • Goa",
    subtitle:
      "Highway ghats, Atal Setu toll breakdowns, CNG stops & return-trip tips.",
    episodesCount: "40+ Episodes",
    accentColor: "#15803D",
    badgeText: "HIGHWAY",
  },
];

export const ROUTE_CORRIDORS: CorridorRouteItem[] = [
  {
    id: "route-mumbai-local",
    name: "Mumbai Local",
    shortLabel: "Local City Loop",
    routeTag: "Mumbai Local",
    origin: "Colaba / CSMT",
    destination: "Borivali • Thane • Vashi",
    distance: "45 km avg",
    driveTime: "1.5 – 3 hrs",
    roadStatus: "Peak Traffic",
    tollEstimate: "₹45 – ₹250 (Sea Link / Atal Setu)",
    cngNotes: "24/7 MGL pumps at Wadala, Sion, Andheri MIDC & Turbhe",
    keyCheckpoints: ["Bandra–Worli Sea Link", "WEH & EEH", "CSMIA T1/T2", "BKC & Vashi"],
    summary:
      "Core city grid covering South Mumbai, Western & Central suburbs, Airport terminals, and Navi Mumbai nodes.",
  },
  {
    id: "route-pune",
    name: "Mumbai → Pune",
    shortLabel: "Expressway",
    routeTag: "Mumbai → Pune",
    origin: "Mumbai / Navi Mumbai",
    destination: "Lonavala • Wakad • Pune",
    distance: "148 km",
    driveTime: "3 – 3.5 hrs",
    roadStatus: "Smooth",
    tollEstimate: "₹320 Expressway (+ ₹250 Atal Setu)",
    cngNotes: "Top up at Kalamboli / Panvel or Khalapur Food Mall before ghat",
    keyCheckpoints: ["Atal Setu / Vashi", "Kalamboli", "Khalapur Toll", "Khandala Ghat", "Urse"],
    summary:
      "Most popular outstation cab corridor. Early morning departures avoid Panvel bottlenecks and maximize return-trip odds.",
  },
  {
    id: "route-nashik",
    name: "Mumbai → Nashik",
    shortLabel: "Kasara Ghat",
    routeTag: "Mumbai → Nashik",
    origin: "Thane / Eastern Suburbs",
    destination: "Igatpuri • Nashik Road",
    distance: "167 km",
    driveTime: "3.5 – 4.5 hrs",
    roadStatus: "Ghat Fog",
    tollEstimate: "₹265 – ₹310 (Padgha + Ghoti)",
    cngNotes: "Fill full tank in Thane/Bhiwandi; limited high-pressure CNG past Shahapur",
    keyCheckpoints: ["Majiwada Thane", "Padgha", "Shahapur", "Kasara Ghat", "Igatpuri"],
    summary:
      "Scenic Sahyadri climb along NH-160. Watch for night fog above Igatpuri and slow container traffic on steep curves.",
  },
  {
    id: "route-goa",
    name: "Mumbai → Goa",
    shortLabel: "NH-66 Coastal",
    routeTag: "Mumbai → Goa",
    origin: "Panvel / South Mumbai",
    destination: "Chiplun • Sawantwadi • Panaji",
    distance: "585 km",
    driveTime: "10.5 – 12.5 hrs",
    roadStatus: "Smooth",
    tollEstimate: "₹450 – ₹600",
    cngNotes: "Switch to Petrol/Diesel backup in Konkan stretches past Mahad",
    keyCheckpoints: ["Panvel", "Mangaon", "Kashedi Tunnel", "Chiplun", "Kankavli", "Patradevi"],
    summary:
      "Long-haul coastal outstation run. Start before 5 AM from Panvel to clear Konkan town traffic before midday.",
  },
];

export interface ViewerTipPayload {
  type: ViewerTipType;
  name: string;
  contact: string;
  location?: string;
  subject: string;
  message: string;
}
