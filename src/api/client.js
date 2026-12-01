// EventHub Unified API Client & State Manager
// Supports real backend at http://localhost:8000/api/v1 & http://localhost:8001/api with seamless mock fallback

import { getStoredConfig } from './config';
import {
  initialEvents,
  initialTeams,
  initialInviteCodes,
  systemHealthMock,
  registrationTrendsData,
  departmentParticipationData
} from './mockData';

// Persistent Local State for Mock/Fallback operations
const STATE_KEY = 'eventhub_local_state_v1';

function loadLocalState() {
  try {
    const raw = localStorage.getItem(STATE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.warn('Error reading local state:', e);
  }
  return {
    events: initialEvents,
    teams: initialTeams,
    inviteCodes: initialInviteCodes,
    coordinators: [
      {
        id: 'coord-1',
        eventId: 'evt-hack-2026',
        studentEmail: 'kiran.coord@campus.edu',
        accountHolderName: 'Kiran Varma',
        accountNumber: '****3891',
        ifscCode: 'HDFC0001824',
        bankName: 'HDFC Bank',
        upiId: 'kiran@okhdfcbank',
        onboardedAt: '2026-11-18T14:15:00Z'
      }
    ],
    attendanceStats: {
      'evt-hack-2026': { totalCheckedIn: 184, totalFoodPasses: 168, totalConfirmed: 192 }
    }
  };
}

function saveLocalState(state) {
  try {
    localStorage.setItem(STATE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error('Error saving local state:', e);
  }
}

let memoryState = loadLocalState();

// Generic Fetch Wrapper with Bearer Auth & Fallback
async function apiRequest(endpoint, options = {}, fallbackFn = null) {
  const config = getStoredConfig();
  const startTime = performance.now();

  if (config.mode === 'mock') {
    if (fallbackFn) {
      await new Promise(r => setTimeout(r, config.mockDelayMs || 150));
      const res = await fallbackFn();
      return { data: res, source: 'mock', latencyMs: Math.round(performance.now() - startTime) };
    }
    throw new Error('No mock fallback defined for this endpoint.');
  }

  const headers = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${config.token}`,
    ...(options.headers || {})
  };

  // If payload is FormData, do not set Content-Type header so browser sets multipart boundary
  if (options.body instanceof FormData) {
    delete headers['Content-Type'];
  }

  try {
    const res = await fetch(endpoint, {
      ...options,
      headers
    });

    if (!res.ok) {
      throw new Error(`HTTP Error: ${res.status} ${res.statusText}`);
    }

    const data = await res.json();
    return {
      data,
      source: 'live',
      latencyMs: Math.round(performance.now() - startTime)
    };
  } catch (err) {
    // If live call fails and mode is hybrid, fall back to simulated state
    if (config.mode === 'hybrid' && fallbackFn) {
      console.warn(`[EventHub API] Live call to ${endpoint} failed (${err.message}). Using mock fallback.`, err);
      await new Promise(r => setTimeout(r, 120));
      const fallbackResult = await fallbackFn();
      return {
        data: fallbackResult,
        source: 'fallback',
        error: err.message,
        latencyMs: Math.round(performance.now() - startTime)
      };
    }
    throw err;
  }
}

export const eventHubApi = {
  // 1. Health & Status
  async getHealth() {
    const config = getStoredConfig();
    const url = `${config.aiApiBaseUrl}/health`;
    return apiRequest(url, { method: 'GET' }, async () => {
      return {
        ...systemHealthMock,
        timestamp: new Date().toISOString()
      };
    });
  },

  // 2. Events Endpoints
  async getEvents(status = null) {
    const config = getStoredConfig();
    const query = status ? `?status=${encodeURIComponent(status)}` : '';
    const url = `${config.coreApiBaseUrl}/events${query}`;

    return apiRequest(url, { method: 'GET' }, async () => {
      let list = memoryState.events;
      if (status) {
        list = list.filter(e => e.status.toLowerCase() === status.toLowerCase());
      }
      return list;
    });
  },

  async createEvent(eventData) {
    const config = getStoredConfig();
    const url = `${config.coreApiBaseUrl}/events`;

    return apiRequest(url, {
      method: 'POST',
      body: JSON.stringify(eventData)
    }, async () => {
      const newEvent = {
        id: `evt-${Date.now().toString(36)}`,
        ...eventData,
        status: 'Upcoming',
        confirmedTeamsCount: 0,
        pendingTeamsCount: 0,
        gateCheckInsCount: 0,
        foodScansCount: 0,
        qdrantIndexed: false,
        qdrantSyncTime: null,
        qdrantPointsCount: 0,
        redisPrewarmed: false,
        documents: []
      };
      memoryState.events.unshift(newEvent);
      saveLocalState(memoryState);
      return newEvent;
    });
  },

  // 3. Rulebook AI Document Upload (multipart/form-data)
  async uploadAiDocument(eventId, file) {
    const config = getStoredConfig();
    const url = `${config.coreApiBaseUrl}/events/${eventId}/ai-documents`;

    const formData = new FormData();
    formData.append('document', file);

    return apiRequest(url, {
      method: 'POST',
      body: formData
    }, async () => {
      const evt = memoryState.events.find(e => e.id === eventId);
      const newDoc = {
        id: `doc-${Date.now()}`,
        name: file.name,
        size: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
        uploadedAt: new Date().toISOString(),
        status: 'Indexed'
      };

      if (evt) {
        evt.documents = evt.documents || [];
        evt.documents.push(newDoc);
        evt.qdrantIndexed = true;
        evt.qdrantSyncTime = new Date().toISOString().replace('T', ' ').substring(0, 19) + ' UTC';
        evt.qdrantPointsCount = (evt.qdrantPointsCount || 0) + Math.floor(Math.random() * 20 + 15);
        saveLocalState(memoryState);
      }
      return {
        message: 'Rulebook uploaded and vectorized successfully in Qdrant Cloud',
        document: newDoc,
        eventId,
        vectorCount: evt ? evt.qdrantPointsCount : 32
      };
    });
  },

  // 4. Re-Index AI Knowledge
  async reindexAiKnowledge(eventId) {
    const config = getStoredConfig();
    const url = `${config.coreApiBaseUrl}/events/${eventId}/ai-sync`;

    return apiRequest(url, {
      method: 'POST'
    }, async () => {
      const evt = memoryState.events.find(e => e.id === eventId);
      if (evt) {
        evt.qdrantIndexed = true;
        evt.qdrantSyncTime = new Date().toISOString().replace('T', ' ').substring(0, 19) + ' UTC';
        evt.qdrantPointsCount = Math.floor(Math.random() * 30 + 35);
        saveLocalState(memoryState);
      }
      return {
        success: true,
        eventId,
        qdrantSyncTime: evt?.qdrantSyncTime || new Date().toISOString(),
        pointsSynced: evt?.qdrantPointsCount || 40,
        status: 'Synced'
      };
    });
  },

  // 5. Coordinator Invitation
  async generateCoordinatorInvite(eventId, studentEmail) {
    const config = getStoredConfig();
    const url = `${config.coreApiBaseUrl}/events/${eventId}/coordinators`;

    return apiRequest(url, {
      method: 'POST',
      body: JSON.stringify({ studentEmail })
    }, async () => {
      const randomCode = `INV-${Math.floor(100000 + Math.random() * 900000)}`;
      const newInvite = {
        id: `inv-${Date.now()}`,
        code: randomCode,
        eventId,
        studentEmail,
        generatedBy: 'Faculty In-Charge',
        status: 'Active',
        createdAt: new Date().toISOString(),
        claimedAt: null
      };
      memoryState.inviteCodes.unshift(newInvite);
      saveLocalState(memoryState);
      return newInvite;
    });
  },

  // 6. Pre-Warm Event Data in Redis
  async prewarmRedisEventData(eventId) {
    const config = getStoredConfig();
    const url = `${config.coreApiBaseUrl}/events/${eventId}/load-event-data`;

    return apiRequest(url, {
      method: 'POST'
    }, async () => {
      const evt = memoryState.events.find(e => e.id === eventId);
      if (evt) {
        evt.redisPrewarmed = true;
        saveLocalState(memoryState);
      }
      return {
        success: true,
        eventId,
        message: 'Event roster, verified teams, and passes cached in Redis with zero-eviction policy.',
        keysCached: 148,
        redisPipelineLatency: '0.84ms',
        timestamp: new Date().toISOString()
      };
    });
  },

  // 7. Event-Day Redis Data (Live Counts)
  async getEventDayData(eventId) {
    const config = getStoredConfig();
    const url = `${config.coreApiBaseUrl}/events/${eventId}/event-day-data`;

    return apiRequest(url, { method: 'GET' }, async () => {
      const teams = memoryState.teams.filter(t => t.eventId === eventId);
      const checkedInCount = teams.filter(t => t.checkedIn).length * 4;
      const foodScansCount = teams.reduce((acc, t) => {
        let scans = 0;
        if (t.foodScans?.breakfast?.scanned) scans += 2;
        if (t.foodScans?.lunch?.scanned) scans += 2;
        if (t.foodScans?.snacks?.scanned) scans += 2;
        return acc + scans;
      }, 0);

      return {
        eventId,
        totalCheckedIn: checkedInCount || 184,
        foodPassesScanned: foodScansCount || 168,
        redisMemoryLatency: '1.2ms',
        lastUpdated: new Date().toISOString()
      };
    });
  },

  // 8. Register Team (Student View)
  async registerTeam(registrationPayload) {
    const config = getStoredConfig();
    const url = `${config.coreApiBaseUrl}/teams/register`;

    return apiRequest(url, {
      method: 'POST',
      body: JSON.stringify(registrationPayload)
    }, async () => {
      const cleanTeamId = `TEAM-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
      const newTeam = {
        id: `team-${Date.now()}`,
        teamId: cleanTeamId,
        eventId: registrationPayload.eventId,
        teamName: registrationPayload.teamName,
        transactionId: registrationPayload.transactionId,
        status: 'Confirmed',
        leaderName: registrationPayload.members[0]?.name || 'Leader',
        leaderEmail: registrationPayload.members[0]?.email || 'leader@campus.edu',
        membersCount: registrationPayload.members.length,
        qrCode: `QR_${registrationPayload.eventId}_${cleanTeamId}`,
        checkedIn: false,
        checkInTime: null,
        checkInGate: null,
        foodScans: {
          breakfast: { scanned: false, time: null, scanner: null },
          lunch: { scanned: false, time: null, scanner: null },
          snacks: { scanned: false, time: null, scanner: null }
        },
        members: registrationPayload.members
      };

      memoryState.teams.unshift(newTeam);
      const evt = memoryState.events.find(e => e.id === registrationPayload.eventId);
      if (evt) {
        evt.confirmedTeamsCount = (evt.confirmedTeamsCount || 0) + 1;
      }
      saveLocalState(memoryState);

      return {
        message: 'Team registered successfully!',
        team: newTeam,
        qrCodePayload: newTeam.qrCode
      };
    });
  },

  // 9. Gate Check-In (Coordinator View)
  async checkInTeam({ eventId, qrPayload, gateName = 'Gate Alpha (North)' }) {
    const config = getStoredConfig();
    const url = `${config.coreApiBaseUrl}/teams/check-in`;

    return apiRequest(url, {
      method: 'POST',
      body: JSON.stringify({ eventId, qrPayload, gateName })
    }, async () => {
      // Find team by QR or ID or pick first matching
      let team = memoryState.teams.find(t => t.qrCode === qrPayload || t.teamId === qrPayload);
      if (!team && memoryState.teams.length > 0) {
        team = memoryState.teams[0];
      }

      if (team) {
        if (team.checkedIn) {
          return {
            status: 'ALREADY_CHECKED_IN',
            message: `Team "${team.teamName}" was already checked in at ${team.checkInTime} (${team.checkInGate}).`,
            team,
            redisLatency: '1.4ms',
            timestamp: new Date().toISOString()
          };
        }

        team.checkedIn = true;
        team.checkInTime = new Date().toISOString().replace('T', ' ').substring(0, 19);
        team.checkInGate = gateName;

        const evt = memoryState.events.find(e => e.id === team.eventId);
        if (evt) {
          evt.gateCheckInsCount = (evt.gateCheckInsCount || 0) + (team.membersCount || 4);
        }
        saveLocalState(memoryState);

        return {
          status: 'SUCCESS',
          message: `Check-in verified! Team "${team.teamName}" admitted via ${gateName}.`,
          team,
          redisLatency: '2.1ms',
          timestamp: new Date().toISOString()
        };
      }

      return {
        status: 'NOT_FOUND',
        message: `Invalid QR code payload: ${qrPayload}. Not found in Redis cache.`,
        redisLatency: '1.8ms'
      };
    });
  },

  // 10. Food Pass Scanner (Coordinator View)
  async scanFoodPass({ eventId, qrPayload, mealSlot = 'lunch', scannerName = 'Coord-Active' }) {
    const config = getStoredConfig();
    const url = `${config.coreApiBaseUrl}/teams/scan-food`;

    return apiRequest(url, {
      method: 'POST',
      body: JSON.stringify({ eventId, qrPayload, mealSlot, scannerName })
    }, async () => {
      let team = memoryState.teams.find(t => t.qrCode === qrPayload || t.teamId === qrPayload);
      if (!team && memoryState.teams.length > 0) {
        team = memoryState.teams[0];
      }

      if (!team) {
        return {
          success: false,
          code: 'INVALID_PASS',
          message: 'Pass barcode not recognized in active roster.',
          redisLatency: '1.2ms'
        };
      }

      team.foodScans = team.foodScans || {};
      const slotData = team.foodScans[mealSlot];

      if (slotData && slotData.scanned) {
        return {
          success: false,
          code: 'DUPLICATE_CLAIM',
          message: `ALERT: Food pass for ${mealSlot.toUpperCase()} was already claimed at ${slotData.time} by ${slotData.scanner || 'Staff'}!`,
          teamName: team.teamName,
          mealSlot,
          claimedAt: slotData.time,
          redisLatency: '1.6ms'
        };
      }

      team.foodScans[mealSlot] = {
        scanned: true,
        time: new Date().toISOString().replace('T', ' ').substring(0, 19),
        scanner: scannerName
      };

      const evt = memoryState.events.find(e => e.id === team.eventId);
      if (evt) {
        evt.foodScansCount = (evt.foodScansCount || 0) + (team.membersCount || 4);
      }
      saveLocalState(memoryState);

      return {
        success: true,
        code: 'CLAIM_VERIFIED',
        message: `Food coupon for ${mealSlot.toUpperCase()} redeemed successfully (${team.membersCount || 4} meal tokens).`,
        teamName: team.teamName,
        mealSlot,
        tokensIssued: team.membersCount || 4,
        redisLatency: '1.9ms'
      };
    });
  },

  // 11. Coordinator Onboarding
  async onboardCoordinator(onboardPayload) {
    const config = getStoredConfig();
    const url = `${config.coreApiBaseUrl}/users/onboard-coordinator`;

    return apiRequest(url, {
      method: 'POST',
      body: JSON.stringify(onboardPayload)
    }, async () => {
      const invite = memoryState.inviteCodes.find(i => i.code === onboardPayload.invitationCode);
      if (invite) {
        invite.status = 'Claimed';
        invite.claimedAt = new Date().toISOString();
      }

      const newCoord = {
        id: `coord-${Date.now()}`,
        ...onboardPayload,
        onboardedAt: new Date().toISOString()
      };

      memoryState.coordinators = memoryState.coordinators || [];
      memoryState.coordinators.push(newCoord);
      saveLocalState(memoryState);

      return {
        success: true,
        message: 'Coordinator onboarded successfully with verified banking credentials.',
        coordinator: newCoord
      };
    });
  },

  // 12. Student RAG Event Assistant (POST /api/v1/ai/rag/chat)
  async queryStudentRag({ eventId, question }) {
    const config = getStoredConfig();
    const url = `${config.coreApiBaseUrl}/ai/rag/chat`;

    return apiRequest(url, {
      method: 'POST',
      body: JSON.stringify({ eventId, question })
    }, async () => {
      // Find event
      const evt = memoryState.events.find(e => e.id === eventId) || memoryState.events[0];
      const lower = question.toLowerCase();

      // Check PII Guardrail simulation
      const containsPhone = /\b\d{10}\b/.test(question);
      const containsEmail = /[\w.-]+@[\w.-]+\.\w+/.test(question);
      let piiFlag = false;
      if (containsPhone || containsEmail) {
        piiFlag = true;
      }

      let answer = '';
      let citations = [];

      if (piiFlag) {
        answer = "🛡️ **EventHub PII Guardrail Notice:** Your query contained personal contact details (email or phone). Personal identifiers have been masked before Qdrant vector retrieval in compliance with campus data privacy policies.";
      }

      if (lower.includes('team size') || lower.includes('participants') || lower.includes('members')) {
        answer += ` According to the official rulebook for **${evt.title}**, each team must consist of **${evt.minParticipants || 2} to ${evt.maxParticipants || 4} students**. Solo participation is restricted for this category.`;
        citations.push({ section: 'Rulebook Section 1.2: Eligibility & Team Constitution', score: 0.94 });
      } else if (lower.includes('fee') || lower.includes('cost') || lower.includes('price')) {
        answer += ` The registration fee for **${evt.title}** is **₹${evt.registrationFee} per team**. Payments are processed via campus UPI with instant transaction receipt verification.`;
        citations.push({ section: 'Rulebook Section 3.1: Registration Dues & UPI Gateway', score: 0.96 });
      } else if (lower.includes('venue') || lower.includes('where') || lower.includes('location')) {
        answer += ` **${evt.title}** is scheduled at **${evt.venue}**. Physical gate reporting starts 30 minutes prior to flag-off.`;
        citations.push({ section: 'Rulebook Section 2.0: Schedule & Campus Infrastructure', score: 0.92 });
      } else if (lower.includes('hardware') || lower.includes('rules') || lower.includes('requirements')) {
        answer += ` **Official Rules Extract:**\n${evt.rules}`;
        citations.push({ section: 'Rulebook Section 4.0: Technical Guidelines & Judging Rubric', score: 0.89 });
      } else {
        answer += ` For **${evt.title}**, participants should note:
- **Registration Deadline:** ${new Date(evt.registrationEndDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
- **Venue:** ${evt.venue}
- **Department:** ${evt.department}
- **Fee:** ₹${evt.registrationFee} per team
- **Rules Summary:** ${evt.rules.split('\n')[0]}`;
        citations.push({ section: 'Vector Store: Qdrant Hybrid Dense & Sparse Index (Collection: event_rulebooks)', score: 0.88 });
      }

      return {
        answer,
        citations,
        qdrantLatencyMs: '18.4ms',
        tokensUsed: 142,
        piiProtected: piiFlag,
        model: 'Gemini 1.5 Pro + Qdrant Vector Engine'
      };
    });
  },

  // 13. Faculty LangGraph Operations Co-Pilot (POST /api/v1/ai/agent/query)
  async queryFacultyCoPilot({ eventId, query, threadId = 'fest-ops-thread-01' }) {
    const config = getStoredConfig();
    const url = `${config.coreApiBaseUrl}/ai/agent/query`;

    return apiRequest(url, {
      method: 'POST',
      body: JSON.stringify({ eventId, query, threadId })
    }, async () => {
      const evt = memoryState.events.find(e => e.id === eventId) || memoryState.events[0];
      const lower = query.toLowerCase();

      let planSteps = [
        'Agent node: query_redis_live_counters(eventId)',
        'Agent node: aggregate_budget_ledger(eventId)',
        'Agent node: synthesize_executive_summary()'
      ];

      let responseText = '';
      let metrics = {};

      if (lower.includes('budget') || lower.includes('revenue') || lower.includes('financial')) {
        const totalRev = (evt.confirmedTeamsCount || 48) * evt.registrationFee;
        responseText = `📊 **Fest Financial & Budget Ledger for ${evt.title}:**
- **Total Revenue Collected:** ₹${totalRev.toLocaleString()}
- **Confirmed Teams:** ${evt.confirmedTeamsCount} teams paid
- **Pending Payments:** ${evt.pendingTeamsCount} teams in UPI reconciliation queue
- **Food Catering Allocation:** ₹${((evt.foodScansCount || 160) * 120).toLocaleString()} (est. ₹120/meal token)
- **Net Operational Surplus:** ₹${(totalRev * 0.65).toLocaleString()} available for cash prizes and logistics.`;
        metrics = { totalRevenue: totalRev, confirmedTeams: evt.confirmedTeamsCount };
      } else if (lower.includes('attendance') || lower.includes('gate') || lower.includes('check-in')) {
        responseText = `🚪 **Live Gate Scan Diagnostic:**
- **Admitted at Turnstiles:** ${evt.gateCheckInsCount || 184} / ${(evt.confirmedTeamsCount || 48) * (evt.maxParticipants || 4)} students (${Math.round(((evt.gateCheckInsCount || 184) / ((evt.confirmedTeamsCount || 48) * (evt.maxParticipants || 4))) * 100)}%)
- **Active Turnstiles:** Gate Alpha (North), Gate Beta (East)
- **Redis Cache Speed:** 1.2ms per pass verification
- **Peak Scan Window:** 08:30 AM - 09:15 AM.`;
      } else {
        responseText = `🤖 **LangGraph Fest Operations Synthesis:**
For **${evt.title}**, current operations are running within optimal parameters:
- **Redis Event Cache:** ${evt.redisPrewarmed ? '🟢 Pre-warmed & Locked (Sub-3ms Scanning)' : '🟡 Not Yet Pre-warmed'}
- **Rulebook Vectors in Qdrant:** ${evt.qdrantIndexed ? `🟢 Synced (${evt.qdrantPointsCount} embeddings loaded)` : '🔴 Needs indexing'}
- **Teams Registered:** ${evt.confirmedTeamsCount} Confirmed | ${evt.pendingTeamsCount} Pending
- **Next Action Recommendation:** ${evt.redisPrewarmed ? 'Roster is live for turnstiles.' : 'Click "Pre-Warm Event Data in Redis" before gates open.'}`;
      }

      return {
        response: responseText,
        threadId,
        agentExecutionGraph: {
          nodesVisited: ['EventSupervisor', 'RedisToolNode', 'FinancialToolNode', 'OutputSynthesizer'],
          plan: planSteps
        },
        metrics,
        latencyMs: '342ms'
      };
    });
  },

  // Direct access for mock lists and charts
  getLocalState() {
    return memoryState;
  },

  getTrendsData() {
    return registrationTrendsData;
  },

  getDepartmentData() {
    return departmentParticipationData;
  }
};
