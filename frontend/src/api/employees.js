import { API_BASE_URL } from '../config';

const EMPLOYEES_URL = `${API_BASE_URL}/employees`;

async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  if (!response.ok) {
    let message = `Request failed with status ${response.status}`;
    try {
      const body = await response.json();
      if (body?.message) {
        message = body.message;
      } else if (body?.errors) {
        message = Object.values(body.errors).flat().join(' ');
      } else if (body?.title) {
        message = body.title;
      }
    } catch {
      // Response had no JSON body.
    }
    throw new Error(message);
  }

  return response.status === 204 ? null : response.json();
}

export const getEmployees = () => request(EMPLOYEES_URL);

export const getEmployee = (id) => request(`${EMPLOYEES_URL}/${id}`);

export const createEmployee = (employee) =>
  request(EMPLOYEES_URL, { method: 'POST', body: JSON.stringify(employee) });

export const updateEmployee = (id, employee) =>
  request(`${EMPLOYEES_URL}/${id}`, { method: 'PUT', body: JSON.stringify({ ...employee, id }) });

export const deleteEmployee = (id) => request(`${EMPLOYEES_URL}/${id}`, { method: 'DELETE' });
