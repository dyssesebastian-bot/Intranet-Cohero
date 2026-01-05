
// Safely access environment variables with fallbacks to avoid "undefined is not an object" errors.
const API_BASE_URL = 
  (import.meta as any).env?.VITE_API_URL || 
  (typeof process !== 'undefined' && process.env.VITE_API_URL) || 
  'http://localhost:3001';

export const callGemini = async (prompt: string): Promise<string> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/gemini`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt }),
    });

    if (!response.ok) {
      throw new Error(`Backend failure: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return data.response;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// Mock local data fetchers for UI demo
export const getDashboardStats = () => ({
  deadlines: 3,
  newLeads: 5,
  tasksToday: 8
});
