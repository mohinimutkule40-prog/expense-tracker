const BASE = '/api/expenses';

async function request(url, options) {
  let res;
  try {
    res = await fetch(url, { headers: { 'Content-Type': 'application/json' }, ...options });
  } catch {
    throw new Error('Cannot reach the server. Is it running?');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

function query(filters) {
  const params = new URLSearchParams();
  if (filters.category) params.set('category', filters.category);
  if (filters.month) params.set('month', filters.month);
  const text = params.toString();
  return text ? `?${text}` : '';
}

export const getExpenses = (filters) => request(`${BASE}${query(filters)}`);
export const getSummary = (filters) => request(`${BASE}/summary${query(filters)}`);
export const createExpense = (body) => request(BASE, { method: 'POST', body: JSON.stringify(body) });
export const updateExpense = (id, body) => request(`${BASE}/${id}`, { method: 'PUT', body: JSON.stringify(body) });
export const deleteExpense = (id) => request(`${BASE}/${id}`, { method: 'DELETE' });