const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000';

/**
 * Process a video/audio source through the full backend pipeline.
 * @param {{ source: string|File, language: string, inputMode: 'url'|'file' }} data
 * @returns {Promise<object>} Pipeline results
 */
export async function processVideo({ source, language, inputMode }) {
  const formData = new FormData();
  formData.append('language', language);

  if (inputMode === 'url') {
    formData.append('url', source);
  } else {
    formData.append('file', source);
  }

  const res = await fetch(`${API_BASE}/api/process`, {
    method: 'POST',
    body: formData,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: 'Server error' }));
    throw new Error(err.detail || `HTTP ${res.status}`);
  }

  return res.json();
}

/**
 * Ask a question about the meeting via RAG.
 * @param {string} sessionId
 * @param {string} question
 * @returns {Promise<string>} Answer text
 */
export async function chatWithMeeting(sessionId, question) {
  const res = await fetch(`${API_BASE}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ session_id: sessionId, question }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: 'Server error' }));
    throw new Error(err.detail || `HTTP ${res.status}`);
  }

  const data = await res.json();
  return data.answer;
}

/**
 * Health check.
 */
export async function checkHealth() {
  const res = await fetch(`${API_BASE}/api/health`);
  return res.ok;
}
