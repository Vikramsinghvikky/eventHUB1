// Initial Mock Database for EventHub with strictly the 5 Featured Events + Catalog

export const initialEvents = [
  {
    id: 'evt-hack-jnnce-2026',
    title: 'HackJNNCE 2026',
    subtitle: '24hr National AI Hackathon • AIML Dept',
    shortTitle: 'HackJNNCE 2026',
    description: 'Flagship national collegiate hackathon featuring agentic workflows, high-throughput distributed systems, and edge robotics.',
    category: 'Hackathons',
    department: 'AIML Dept',
    venue: 'APJ Abdul Kalam Auditorium & Innovation Hub',
    startDate: '2026-11-28T09:00:00Z',
    endDate: '2026-11-29T21:00:00Z',
    registrationEndDate: '2026-11-26T23:59:00Z',
    maxParticipants: 4,
    minParticipants: 2,
    registrationFee: 499,
    status: 'Upcoming',
    isFeatured: true,
    tag: 'FLAGSHIP HACKATHON',
    badge: 'NEW',
    bannerGradient: 'from-[#FF6B00] via-orange-600 to-amber-700',
    stats: '68 Teams Registered • ₹1.5L Prize Pool',
    accentColor: '#FF6B00',
    qdrantIndexed: true,
    qdrantSyncTime: '2026-11-18 18:30:00 UTC',
    qdrantPointsCount: 48,
    redisPrewarmed: true,
    documents: [
      { id: 'doc-1', name: 'HackJNNCE_2026_Official_Rulebook.pdf', size: '2.4 MB', uploadedAt: '2026-11-18T10:15:00Z', status: 'Indexed' }
    ],
    confirmedTeamsCount: 68,
    pendingTeamsCount: 16,
    gateCheckInsCount: 214,
    foodScansCount: 198
  },
  {
    id: 'evt-ai-avlokan-2k26',
    title: 'AI AVLOKAN 2k26',
    subtitle: 'Inter-College Tech Symposium • Live Registrations',
    shortTitle: 'AI AVLOKAN 2k26',
    description: 'Premier national technical symposium featuring paper presentations, LLM benchmark challenges, and autonomous agent demos.',
    category: 'Workshops',
    department: 'AIML Dept',
    venue: 'Civil Seminar Hall & Data Labs',
    startDate: '2026-11-29T09:30:00Z',
    endDate: '2026-11-29T18:00:00Z',
    registrationEndDate: '2026-11-27T18:00:00Z',
    maxParticipants: 3,
    minParticipants: 1,
    registrationFee: 250,
    status: 'Ongoing',
    isFeatured: true,
    tag: 'GENAI SYMPOSIUM',
    badge: 'LIVE',
    bannerGradient: 'from-blue-600 via-indigo-700 to-slate-900',
    stats: '52 Teams • 14 Paper Tracks',
    accentColor: '#3B82F6',
    qdrantIndexed: true,
    qdrantSyncTime: '2026-11-17 14:10:00 UTC',
    qdrantPointsCount: 36,
    redisPrewarmed: true,
    documents: [
      { id: 'doc-2', name: 'AI_AVLOKAN_2k26_Call_For_Papers.pdf', size: '1.9 MB', uploadedAt: '2026-11-17T12:00:00Z', status: 'Indexed' }
    ],
    confirmedTeamsCount: 52,
    pendingTeamsCount: 8,
    gateCheckInsCount: 162,
    foodScansCount: 154
  },
  {
    id: 'evt-trackshift-motorsport',
    title: 'TrackShift Motorsport',
    subtitle: 'Applied Motorsport Engineering Challenge',
    shortTitle: 'TrackShift Motorsport',
    description: 'High-speed autonomous drone obstacle racing and custom electric go-kart endurance championship.',
    category: 'Sports',
    department: 'Mech & Auto Dept',
    venue: 'Main Campus Sports Ground Circuit',
    startDate: '2026-11-30T10:00:00Z',
    endDate: '2026-11-30T17:00:00Z',
    registrationEndDate: '2026-11-28T12:00:00Z',
    maxParticipants: 5,
    minParticipants: 3,
    registrationFee: 799,
    status: 'Upcoming',
    isFeatured: true,
    tag: 'MOTORSPORT GP',
    badge: 'NEW',
    bannerGradient: 'from-red-600 via-rose-700 to-neutral-900',
    stats: '24 Race Teams • 850m Track',
    accentColor: '#EF4444',
    qdrantIndexed: true,
    qdrantSyncTime: '2026-11-18 20:00:00 UTC',
    qdrantPointsCount: 32,
    redisPrewarmed: false,
    documents: [],
    confirmedTeamsCount: 24,
    pendingTeamsCount: 6,
    gateCheckInsCount: 0,
    foodScansCount: 0
  },
  {
    id: 'evt-sovereign-2026',
    title: 'SOVEREIGN 2026',
    subtitle: 'Annual Flagship Cultural & Tech Fest',
    shortTitle: 'SOVEREIGN 2026',
    description: 'The monumental inter-college cultural celebration featuring battle of bands, fashion arena, comedy spotlight, and pro-night DJ.',
    category: 'Cultural',
    department: 'Cultural Council',
    venue: 'Open Air Amphitheatre & Quadrangle',
    startDate: '2026-12-01T17:00:00Z',
    endDate: '2026-12-01T23:30:00Z',
    registrationEndDate: '2026-11-29T18:00:00Z',
    maxParticipants: 8,
    minParticipants: 4,
    registrationFee: 600,
    status: 'Upcoming',
    isFeatured: true,
    tag: 'ANNUAL FEST',
    badge: 'FEATURED',
    bannerGradient: 'from-purple-600 via-violet-700 to-indigo-950',
    stats: '18 Bands • 3,500 Audience Expected',
    accentColor: '#8B5CF6',
    qdrantIndexed: true,
    qdrantSyncTime: '2026-11-19 09:00:00 UTC',
    qdrantPointsCount: 22,
    redisPrewarmed: true,
    documents: [],
    confirmedTeamsCount: 18,
    pendingTeamsCount: 3,
    gateCheckInsCount: 0,
    foodScansCount: 0
  },
  {
    id: 'evt-codesprint-ui-jam',
    title: 'CodeSprint & UI Jam',
    subtitle: '48hr Product & Agentic AI Buildathon',
    shortTitle: 'CodeSprint & UI Jam',
    description: 'Fast-paced product engineering duel turning complex campus problems into production React/Tailwind interfaces powered by LLMs.',
    category: 'Hackathons',
    department: 'CSE Dept',
    venue: 'Design Studio & Turing Labs 3 & 4',
    startDate: '2026-11-29T08:30:00Z',
    endDate: '2026-11-29T20:30:00Z',
    registrationEndDate: '2026-11-27T23:59:00Z',
    maxParticipants: 3,
    minParticipants: 1,
    registrationFee: 199,
    status: 'Upcoming',
    isFeatured: true,
    tag: 'AGENTIC AI DUEL',
    badge: 'NEW',
    bannerGradient: 'from-emerald-600 via-teal-700 to-cyan-950',
    stats: '42 Teams • Fast Track Judging',
    accentColor: '#10B981',
    qdrantIndexed: false,
    qdrantSyncTime: null,
    qdrantPointsCount: 0,
    redisPrewarmed: false,
    documents: [],
    confirmedTeamsCount: 42,
    pendingTeamsCount: 9,
    gateCheckInsCount: 0,
    foodScansCount: 0
  }
];

export const initialTeams = [
  {
    id: 'team-ck-01',
    teamId: 'TEAM-CK-8821',
    eventId: 'evt-hack-jnnce-2026',
    teamName: 'CyberKnights',
    transactionId: 'UPI-AXS-99482710384',
    status: 'Confirmed',
    leaderName: 'Aarav Sharma',
    leaderEmail: 'aarav.sharma@campus.edu',
    membersCount: 4,
    qrCode: 'QR_EVT_HACK_TEAM_CK_8821',
    checkedIn: true,
    checkInTime: '2026-11-28 08:42:15',
    checkInGate: 'Gate Alpha (North)',
    foodScans: {
      breakfast: { scanned: true, time: '2026-11-28 09:14:02', scanner: 'Coord-Kiran' },
      lunch: { scanned: true, time: '2026-11-28 13:22:45', scanner: 'Coord-Meera' },
      snacks: { scanned: false, time: null, scanner: null }
    },
    members: [
      { name: 'Aarav Sharma', email: 'aarav.sharma@campus.edu', phonenumber: '+91 98451 22301', role: 'Team Lead' },
      { name: 'Rohan Deshmukh', email: 'rohan.d@campus.edu', phonenumber: '+91 98451 22302', role: 'Backend / Docker' },
      { name: 'Sneha Patel', email: 'sneha.p@campus.edu', phonenumber: '+91 98451 22303', role: 'Frontend & UI' },
      { name: 'Aditya Verma', email: 'aditya.v@campus.edu', phonenumber: '+91 98451 22304', role: 'ML Engineer' }
    ]
  },
  {
    id: 'team-nv-02',
    teamId: 'TEAM-NV-4491',
    eventId: 'evt-hack-jnnce-2026',
    teamName: 'NeuralVortex',
    transactionId: 'UPI-HDFC-88204918231',
    status: 'Confirmed',
    leaderName: 'Divya Nair',
    leaderEmail: 'divya.n@campus.edu',
    membersCount: 3,
    qrCode: 'QR_EVT_HACK_TEAM_NV_4491',
    checkedIn: true,
    checkInTime: '2026-11-28 08:55:10',
    checkInGate: 'Gate Beta (East)',
    foodScans: {
      breakfast: { scanned: true, time: '2026-11-28 09:30:19', scanner: 'Coord-Kiran' },
      lunch: { scanned: false, time: null, scanner: null },
      snacks: { scanned: false, time: null, scanner: null }
    },
    members: [
      { name: 'Divya Nair', email: 'divya.n@campus.edu', phonenumber: '+91 98112 34455', role: 'Team Lead' },
      { name: 'Karthik Rao', email: 'karthik.r@campus.edu', phonenumber: '+91 98112 34456', role: 'Systems Engineer' },
      { name: 'Tanvi Joshi', email: 'tanvi.j@campus.edu', phonenumber: '+91 98112 34457', role: 'Data Scientist' }
    ]
  }
];

export const initialInviteCodes = [
  {
    id: 'inv-1',
    code: 'INV-884291',
    eventId: 'evt-hack-jnnce-2026',
    studentEmail: 'kiran.coord@campus.edu',
    generatedBy: 'Dr. Ramesh Kumar (Faculty In-Charge)',
    status: 'Claimed',
    createdAt: '2026-11-18T09:30:00Z',
    claimedAt: '2026-11-18T14:10:00Z'
  },
  {
    id: 'inv-2',
    code: 'INV-392014',
    eventId: 'evt-ai-avlokan-2k26',
    studentEmail: 'meera.coord@campus.edu',
    generatedBy: 'Prof. Sunita Rao (Fest Convenor)',
    status: 'Active',
    createdAt: '2026-11-19T08:00:00Z',
    claimedAt: null
  }
];

export const registrationTrendsData = [
  { date: 'Nov 12', registrations: 18, checkIns: 0, revenue: 8982 },
  { date: 'Nov 13', registrations: 34, checkIns: 0, revenue: 16966 },
  { date: 'Nov 14', registrations: 52, checkIns: 0, revenue: 25948 },
  { date: 'Nov 15', registrations: 89, checkIns: 0, revenue: 44411 },
  { date: 'Nov 16', registrations: 124, checkIns: 0, revenue: 61876 },
  { date: 'Nov 17', registrations: 178, checkIns: 0, revenue: 88822 },
  { date: 'Nov 18', registrations: 245, checkIns: 45, revenue: 122255 },
  { date: 'Nov 19', registrations: 312, checkIns: 276, revenue: 155688 },
];

export const departmentParticipationData = [
  { department: 'AIML', Hackathons: 64, Robotics: 12, Coding: 48, CTF: 28 },
  { department: 'CSE', Hackathons: 82, Robotics: 18, Coding: 96, CTF: 45 },
  { department: 'ISE', Hackathons: 42, Robotics: 8, Coding: 52, CTF: 58 },
  { department: 'ECE', Hackathons: 28, Robotics: 68, Coding: 34, CTF: 16 },
  { department: 'MECH', Hackathons: 14, Robotics: 54, Coding: 12, CTF: 6 },
  { department: 'CIVIL', Hackathons: 8, Robotics: 22, Coding: 10, CTF: 4 },
];

export const systemHealthMock = {
  status: 'healthy',
  timestamp: new Date().toISOString(),
  services: {
    coreApi: { status: 'up', port: 8000, latencyMs: 2.1, version: 'v1.4.2' },
    aiMicroservice: { status: 'up', port: 8001, latencyMs: 12.4, model: 'gemini-1.5-pro' },
    redisCluster: { status: 'connected', host: 'localhost:6379', memoryUsed: '34.8 MB', hitRatio: '99.4%', activeKeys: 1240 },
    qdrantVectorDb: { status: 'healthy', host: 'cloud.qdrant.io', totalVectors: 14200, indexedEvents: 14 }
  }
};
