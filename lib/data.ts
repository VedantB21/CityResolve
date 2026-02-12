// ============================================================
// Smart Urban Grievance System - Data Layer
// Types, mock data, and AI/logic utilities
// ============================================================

// --- Types ---

export type ComplaintStatus = "submitted" | "assigned" | "in-progress" | "resolved"
export type Priority = "low" | "medium" | "high"
export type Category = "roads" | "garbage" | "water" | "streetlights" | "sanitation"
export type Department = "Public Works" | "Sanitation Dept" | "Water Board" | "Electrical Dept" | "Health Dept"

export interface User {
  id: string
  name: string
  email: string
  trustScore: number
}

export interface Complaint {
  id: string
  userId: string
  userName: string
  category: Category
  description: string
  image: string | null
  latitude: number
  longitude: number
  priority: Priority
  priorityScore: number
  status: ComplaintStatus
  department: Department
  slaDeadline: string
  createdAt: string
  resolvedAt: string | null
  duplicateOf: string | null
  duplicateCount: number
}

export interface DepartmentPerformance {
  department: Department
  totalComplaints: number
  resolved: number
  avgResolutionHours: number
  slaComplianceRate: number
  score: number
}

// --- Category to Department mapping ---

export const CATEGORY_DEPARTMENT_MAP: Record<Category, Department> = {
  roads: "Public Works",
  garbage: "Sanitation Dept",
  water: "Water Board",
  streetlights: "Electrical Dept",
  sanitation: "Health Dept",
}

export const CATEGORY_LABELS: Record<Category, string> = {
  roads: "Roads & Potholes",
  garbage: "Garbage Collection",
  water: "Water Supply",
  streetlights: "Streetlights",
  sanitation: "Sanitation & Drains",
}

export const STATUS_LABELS: Record<ComplaintStatus, string> = {
  submitted: "Submitted",
  assigned: "Assigned",
  "in-progress": "In Progress",
  resolved: "Resolved",
}

// --- Severity keywords for priority scoring ---

const SEVERITY_KEYWORDS: Record<string, number> = {
  accident: 10, overflow: 9, danger: 10, broken: 7, collapse: 10,
  flood: 9, fire: 10, emergency: 10, hazard: 9, blocked: 6,
  leak: 7, burst: 8, sewage: 8, toxic: 9, contaminated: 9,
  stink: 5, stench: 5, clogged: 6, crack: 5, damage: 6,
}

const SENSITIVE_LOCATIONS: Record<string, number> = {
  hospital: 10, school: 9, market: 7, temple: 6, mosque: 6,
  church: 6, station: 7, playground: 7, college: 8, clinic: 8,
}

// --- Smart Priority Engine ---

export function calculatePriority(description: string, duplicateCount: number, hoursPending: number): { priority: Priority; score: number; reasons: string[] } {
  let score = 0
  const reasons: string[] = []
  const lowerDesc = description.toLowerCase()

  // Severity keywords
  for (const [keyword, weight] of Object.entries(SEVERITY_KEYWORDS)) {
    if (lowerDesc.includes(keyword)) {
      score += weight
      reasons.push(`Severity keyword: "${keyword}" (+${weight})`)
    }
  }

  // Location sensitivity
  for (const [location, weight] of Object.entries(SENSITIVE_LOCATIONS)) {
    if (lowerDesc.includes(location)) {
      score += weight
      reasons.push(`Sensitive location: "${location}" (+${weight})`)
    }
  }

  // Duplicate count boost
  if (duplicateCount > 0) {
    const dupBoost = Math.min(duplicateCount * 3, 15)
    score += dupBoost
    reasons.push(`${duplicateCount} duplicate(s) reported (+${dupBoost})`)
  }

  // Time pending boost
  if (hoursPending > 48) {
    const timeBoost = Math.min(Math.floor(hoursPending / 24) * 2, 10)
    score += timeBoost
    reasons.push(`Pending ${Math.floor(hoursPending / 24)} days (+${timeBoost})`)
  }

  let priority: Priority = "low"
  if (score >= 20) priority = "high"
  else if (score >= 10) priority = "medium"

  return { priority, score, reasons }
}

// --- Text Similarity (Jaccard) for duplicate detection ---

function tokenize(text: string): Set<string> {
  return new Set(text.toLowerCase().replace(/[^a-z0-9\s]/g, "").split(/\s+/).filter(Boolean))
}

export function textSimilarity(a: string, b: string): number {
  const setA = tokenize(a)
  const setB = tokenize(b)
  const intersection = new Set([...setA].filter(x => setB.has(x)))
  const union = new Set([...setA, ...setB])
  if (union.size === 0) return 0
  return intersection.size / union.size
}

// --- SLA helpers ---

export function getSlaDeadline(category: Category): string {
  const hours: Record<Category, number> = {
    roads: 72,
    garbage: 24,
    water: 48,
    streetlights: 48,
    sanitation: 36,
  }
  const deadline = new Date()
  deadline.setHours(deadline.getHours() + hours[category])
  return deadline.toISOString()
}

export function getSlaStatus(deadline: string): { isViolated: boolean; hoursRemaining: number; percentUsed: number } {
  const now = new Date()
  const dl = new Date(deadline)
  const diffMs = dl.getTime() - now.getTime()
  const hoursRemaining = diffMs / (1000 * 60 * 60)
  const isViolated = hoursRemaining <= 0
  const percentUsed = Math.min(100, Math.max(0, ((72 - hoursRemaining) / 72) * 100))
  return { isViolated, hoursRemaining: Math.round(hoursRemaining * 10) / 10, percentUsed }
}

// --- Mock Data ---

const MOCK_USERS: User[] = [
  { id: "u1", name: "Aarav Sharma", email: "aarav@city.gov", trustScore: 92 },
  { id: "u2", name: "Priya Patel", email: "priya@city.gov", trustScore: 87 },
  { id: "u3", name: "Rohan Mehta", email: "rohan@city.gov", trustScore: 74 },
  { id: "u4", name: "Sneha Gupta", email: "sneha@city.gov", trustScore: 95 },
  { id: "u5", name: "Vikram Singh", email: "vikram@city.gov", trustScore: 68 },
  { id: "u6", name: "Ananya Reddy", email: "ananya@city.gov", trustScore: 81 },
  { id: "u7", name: "Karthik Nair", email: "karthik@city.gov", trustScore: 45 },
  { id: "u8", name: "Deepa Iyer", email: "deepa@city.gov", trustScore: 90 },
]

const now = new Date()
function hoursAgo(h: number): string {
  return new Date(now.getTime() - h * 60 * 60 * 1000).toISOString()
}
function hoursFromNow(h: number): string {
  return new Date(now.getTime() + h * 60 * 60 * 1000).toISOString()
}

export const MOCK_COMPLAINTS: Complaint[] = [
  {
    id: "GRV-1001", userId: "u1", userName: "Aarav Sharma",
    category: "roads", description: "Massive pothole near City Hospital causing accidents. Very dangerous for two-wheelers and pedestrians.",
    image: null, latitude: 28.6139, longitude: 77.2090,
    priority: "high", priorityScore: 27, status: "in-progress",
    department: "Public Works", slaDeadline: hoursFromNow(12), createdAt: hoursAgo(60),
    resolvedAt: null, duplicateOf: null, duplicateCount: 5,
  },
  {
    id: "GRV-1002", userId: "u2", userName: "Priya Patel",
    category: "garbage", description: "Garbage pile not collected for 3 days near market area. Stench is unbearable.",
    image: null, latitude: 28.6280, longitude: 77.2195,
    priority: "high", priorityScore: 19, status: "assigned",
    department: "Sanitation Dept", slaDeadline: hoursFromNow(-2), createdAt: hoursAgo(30),
    resolvedAt: null, duplicateOf: null, duplicateCount: 3,
  },
  {
    id: "GRV-1003", userId: "u3", userName: "Rohan Mehta",
    category: "water", description: "No water supply in Block B since yesterday morning. Children and elderly affected.",
    image: null, latitude: 28.6508, longitude: 77.2334,
    priority: "medium", priorityScore: 14, status: "submitted",
    department: "Water Board", slaDeadline: hoursFromNow(36), createdAt: hoursAgo(12),
    resolvedAt: null, duplicateOf: null, duplicateCount: 1,
  },
  {
    id: "GRV-1004", userId: "u4", userName: "Sneha Gupta",
    category: "streetlights", description: "All streetlights broken on MG Road near school. Very dark and unsafe at night.",
    image: null, latitude: 28.6329, longitude: 77.2195,
    priority: "high", priorityScore: 22, status: "assigned",
    department: "Electrical Dept", slaDeadline: hoursFromNow(20), createdAt: hoursAgo(28),
    resolvedAt: null, duplicateOf: null, duplicateCount: 4,
  },
  {
    id: "GRV-1005", userId: "u5", userName: "Vikram Singh",
    category: "sanitation", description: "Sewage overflow on Main Street. Toxic smell spreading to nearby homes.",
    image: null, latitude: 28.6108, longitude: 77.2290,
    priority: "high", priorityScore: 26, status: "in-progress",
    department: "Health Dept", slaDeadline: hoursFromNow(6), createdAt: hoursAgo(30),
    resolvedAt: null, duplicateOf: null, duplicateCount: 2,
  },
  {
    id: "GRV-1006", userId: "u6", userName: "Ananya Reddy",
    category: "roads", description: "Speed breaker paint faded on Ring Road. Drivers cannot see it at night.",
    image: null, latitude: 28.6200, longitude: 77.2100,
    priority: "low", priorityScore: 6, status: "submitted",
    department: "Public Works", slaDeadline: hoursFromNow(68), createdAt: hoursAgo(4),
    resolvedAt: null, duplicateOf: null, duplicateCount: 0,
  },
  {
    id: "GRV-1007", userId: "u7", userName: "Karthik Nair",
    category: "garbage", description: "Construction debris dumped on footpath near playground. Kids can't play safely.",
    image: null, latitude: 28.6350, longitude: 77.2250,
    priority: "medium", priorityScore: 12, status: "assigned",
    department: "Sanitation Dept", slaDeadline: hoursFromNow(10), createdAt: hoursAgo(14),
    resolvedAt: null, duplicateOf: null, duplicateCount: 1,
  },
  {
    id: "GRV-1008", userId: "u8", userName: "Deepa Iyer",
    category: "water", description: "Water pipeline burst near college campus. Clean water leaking and wasting.",
    image: null, latitude: 28.6450, longitude: 77.2150,
    priority: "high", priorityScore: 21, status: "in-progress",
    department: "Water Board", slaDeadline: hoursFromNow(18), createdAt: hoursAgo(30),
    resolvedAt: null, duplicateOf: null, duplicateCount: 2,
  },
  {
    id: "GRV-1009", userId: "u1", userName: "Aarav Sharma",
    category: "streetlights", description: "Flickering streetlight near bus stop. Annoying but not critical.",
    image: null, latitude: 28.6190, longitude: 77.2340,
    priority: "low", priorityScore: 4, status: "resolved",
    department: "Electrical Dept", slaDeadline: hoursAgo(10), createdAt: hoursAgo(72),
    resolvedAt: hoursAgo(24), duplicateOf: null, duplicateCount: 0,
  },
  {
    id: "GRV-1010", userId: "u2", userName: "Priya Patel",
    category: "sanitation", description: "Drain clogged near temple. Water accumulating during rain and mosquitoes breeding.",
    image: null, latitude: 28.6260, longitude: 77.2080,
    priority: "medium", priorityScore: 16, status: "assigned",
    department: "Health Dept", slaDeadline: hoursFromNow(24), createdAt: hoursAgo(12),
    resolvedAt: null, duplicateOf: null, duplicateCount: 2,
  },
  {
    id: "GRV-1011", userId: "u3", userName: "Rohan Mehta",
    category: "roads", description: "Road cave-in near old bridge. Collapse risk is high. Please send emergency crew.",
    image: null, latitude: 28.6400, longitude: 77.2300,
    priority: "high", priorityScore: 30, status: "submitted",
    department: "Public Works", slaDeadline: hoursFromNow(48), createdAt: hoursAgo(2),
    resolvedAt: null, duplicateOf: null, duplicateCount: 0,
  },
  {
    id: "GRV-1012", userId: "u4", userName: "Sneha Gupta",
    category: "garbage", description: "Overflowing community bin in Sector 12. Stray dogs and crows creating mess.",
    image: null, latitude: 28.6150, longitude: 77.2400,
    priority: "medium", priorityScore: 14, status: "resolved",
    department: "Sanitation Dept", slaDeadline: hoursAgo(20), createdAt: hoursAgo(48),
    resolvedAt: hoursAgo(30), duplicateOf: null, duplicateCount: 1,
  },
]

export const MOCK_DEPARTMENT_PERFORMANCE: DepartmentPerformance[] = [
  { department: "Public Works", totalComplaints: 142, resolved: 98, avgResolutionHours: 54, slaComplianceRate: 72, score: 71 },
  { department: "Sanitation Dept", totalComplaints: 198, resolved: 165, avgResolutionHours: 18, slaComplianceRate: 91, score: 88 },
  { department: "Water Board", totalComplaints: 87, resolved: 62, avgResolutionHours: 36, slaComplianceRate: 78, score: 75 },
  { department: "Electrical Dept", totalComplaints: 110, resolved: 89, avgResolutionHours: 28, slaComplianceRate: 85, score: 82 },
  { department: "Health Dept", totalComplaints: 95, resolved: 70, avgResolutionHours: 42, slaComplianceRate: 68, score: 66 },
]

export function getUsers(): User[] {
  return MOCK_USERS
}

export function getComplaints(): Complaint[] {
  return MOCK_COMPLAINTS
}

export function getComplaintById(id: string): Complaint | undefined {
  return MOCK_COMPLAINTS.find(c => c.id === id)
}

export function getDepartmentPerformance(): DepartmentPerformance[] {
  return MOCK_DEPARTMENT_PERFORMANCE
}

// --- Analytics helpers ---

export function getComplaintsByCategory(): { category: string; count: number }[] {
  const counts: Record<string, number> = {}
  for (const c of MOCK_COMPLAINTS) {
    counts[CATEGORY_LABELS[c.category]] = (counts[CATEGORY_LABELS[c.category]] || 0) + 1
  }
  return Object.entries(counts).map(([category, count]) => ({ category, count }))
}

export function getComplaintsByStatus(): { status: string; count: number }[] {
  const counts: Record<string, number> = {}
  for (const c of MOCK_COMPLAINTS) {
    counts[STATUS_LABELS[c.status]] = (counts[STATUS_LABELS[c.status]] || 0) + 1
  }
  return Object.entries(counts).map(([status, count]) => ({ status, count }))
}

export function getResolutionTrend(): { month: string; resolved: number; submitted: number }[] {
  return [
    { month: "Sep", resolved: 42, submitted: 58 },
    { month: "Oct", resolved: 55, submitted: 62 },
    { month: "Nov", resolved: 61, submitted: 70 },
    { month: "Dec", resolved: 70, submitted: 65 },
    { month: "Jan", resolved: 78, submitted: 72 },
    { month: "Feb", resolved: 85, submitted: 68 },
  ]
}

export function generateComplaintId(): string {
  return `GRV-${Math.floor(2000 + Math.random() * 8000)}`
}
