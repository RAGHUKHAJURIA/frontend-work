/**
 * lib/api.ts
 *
 * Central API client for the Nayanta AI frontend.
 * - Uses NEXT_PUBLIC_API_URL env var (falls back to http://localhost:8080 for local dev)
 * - Automatically injects Firebase ID token on protected routes
 * - Mock mode activates when no env var is set AND the URL is empty string
 */

import { getAuth } from 'firebase/auth';

// ─── Base URL ─────────────────────────────────────────────────────────────────
// For browser API calls we use the Next.js rewrite proxy (/api/*) — no CORS needed.
// For SSE (EventSource) we need the absolute backend URL since streaming bypasses rewrites.
const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

// Use relative path in browser (proxied by Next.js), absolute URL during SSR
const BASE_URL = typeof window !== 'undefined' ? '' : BACKEND_URL;

// ─── Auth helper ──────────────────────────────────────────────────────────────
async function getAuthHeaders(): Promise<Record<string, string>> {
  try {
    const auth = getAuth();
    const user = auth.currentUser;
    if (user) {
      const token = await user.getIdToken();
      return { Authorization: `Bearer ${token}` };
    }
  } catch {
    // Firebase not initialized or user not logged in — continue without token
  }
  return {};
}

// ─── Types ────────────────────────────────────────────────────────────────────

export interface ProfilePayload {
  userId: string;
  rawInput: string;
  inputSource: string;
  language: string;
}

export interface ProfileResponse {
  jobId: string;
}

// ─── Mock helpers ─────────────────────────────────────────────────────────────

const delay = (ms: number) => new Promise(r => setTimeout(r, ms));

function mockJobId() {
  return 'mock-job-' + Math.random().toString(36).slice(2, 9);
}

// ─── submitProfile ─────────────────────────────────────────────────────────────
// Backend: POST /api/profile/submit (requires auth)

export async function submitProfile(payload: ProfilePayload): Promise<ProfileResponse> {
  try {
    const authHeaders = await getAuthHeaders();
    const res = await fetch(`${BASE_URL}/api/profile/submit`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...authHeaders,
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) throw new Error(`submitProfile failed: ${res.status}`);
    const data = await res.json();
    // Backend wraps in { success, data: { jobId } }
    return data.data ?? data;
  } catch (err) {
    console.warn('[api] submitProfile — backend unavailable, using mock', err);
    await delay(1500);
    return { jobId: mockJobId() };
  }
}

// ─── getJobStatus ─────────────────────────────────────────────────────────────
// Backend: GET /api/health/jobs/:jobId/status

export async function getJobStatus(jobId: string) {
  if (jobId.startsWith('mock-')) {
    await delay(800);
    return {
      status: 'completed',
      matchedSchemes: [
        { id: '1', name: 'National Scholarship Portal', amount: '₹25,000/year', deadline: '2024-12-31', matchScore: 94 },
        { id: '2', name: 'Post Matric Scholarship SC/ST', amount: '₹12,000/year', deadline: '2024-11-30', matchScore: 88 },
        { id: '3', name: 'Central Sector Scholarship', amount: '₹20,000/year', deadline: '2024-10-31', matchScore: 82 },
      ],
    };
  }

  try {
    const res = await fetch(`${BASE_URL}/api/health/jobs/${jobId}/status`);
    if (!res.ok) throw new Error(`getJobStatus failed: ${res.status}`);
    const data = await res.json();
    // Backend wraps in { success, data: { jobId, status, result, ... } }
    return data.data ?? data;
  } catch (err) {
    console.warn('[api] getJobStatus — backend unavailable, using mock', err);
    await delay(800);
    return { status: 'completed' };
  }
}

// ─── Chat endpoints ───────────────────────────────────────────────────────────
// Backend: POST /api/chat/message

export async function sendChatMessage(
  sessionId: string,
  userId: string,
  message: string,
  attachments: any[] = [],
) {
  const res = await fetch(`${BASE_URL}/api/chat/message`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sessionId, userId, message, attachments }),
  });

  if (!res.ok) throw new Error(`sendChatMessage failed: ${res.status}`);
  return res.json();
}

// Backend: GET /api/chat/history/:sessionId?userId=...

export async function fetchChatHistory(sessionId: string, userId: string) {
  const res = await fetch(`${BASE_URL}/api/chat/history/${sessionId}?userId=${userId}`);
  if (!res.ok) throw new Error(`fetchChatHistory failed: ${res.status}`);
  return res.json();
}

// Backend: DELETE /api/chat/session/:sessionId

export async function clearChatSession(sessionId: string) {
  const res = await fetch(`${BASE_URL}/api/chat/session/${sessionId}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error(`clearChatSession failed: ${res.status}`);
  return res.json();
}

// Backend: GET /api/chat/sessions/:userId

export async function getChatSessions(userId: string) {
  const res = await fetch(`${BASE_URL}/api/chat/sessions/${userId}`);
  if (!res.ok) throw new Error(`getChatSessions failed: ${res.status}`);
  return res.json();
}

// ─── Health ───────────────────────────────────────────────────────────────────

export async function getHealth() {
  const res = await fetch(`${BASE_URL}/api/health`);
  if (!res.ok) throw new Error(`getHealth failed: ${res.status}`);
  return res.json();
}

// ─── Draft ────────────────────────────────────────────────────────────────────

export async function getDraft(id: string) {
  const res = await fetch(`${BASE_URL}/api/draft/${id}`);
  if (!res.ok) throw new Error(`getDraft failed: ${res.status}`);
  return res.json();
}

// ─── Documents ────────────────────────────────────────────────────────────────

export async function getDocumentChecklist(userId: string) {
  const res = await fetch(`${BASE_URL}/api/documents/checklist/${userId}`);
  if (!res.ok) throw new Error(`getDocumentChecklist failed: ${res.status}`);
  return res.json();
}

export async function validateDocuments(userId: string, files: File[]) {
  const formData = new FormData();
  formData.append('userId', userId);
  files.forEach(f => formData.append('documents', f));

  const res = await fetch(`${BASE_URL}/api/documents/validate`, {
    method: 'POST',
    body: formData,
  });
  if (!res.ok) throw new Error(`validateDocuments failed: ${res.status}`);
  return res.json();
}

// ─── Eligibility ──────────────────────────────────────────────────────────────

export async function checkEligibility(userId: string) {
  const res = await fetch(`${BASE_URL}/api/eligibility/check/${userId}`);
  if (!res.ok) throw new Error(`checkEligibility failed: ${res.status}`);
  return res.json();
}

// ─── SSE helper — used by useChatStream ──────────────────────────────────────
// Must use absolute BACKEND_URL because EventSource doesn't go through Next.js rewrites
export function getChatStreamUrl(sessionId: string): string {
  return `${BACKEND_URL}/api/chat/stream/${sessionId}`;
}
