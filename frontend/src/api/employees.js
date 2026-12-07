import { request } from './client';

export const getEmployees = () => request('/employees');

export const getEmployee = (id) => request(`/employees/${id}`);

export const createEmployee = (employee) =>
  request('/employees', { method: 'POST', body: JSON.stringify(employee) });

export const updateEmployee = (id, employee) =>
  request(`/employees/${id}`, { method: 'PUT', body: JSON.stringify({ ...employee, id }) });

export const deleteEmployee = (id) => request(`/employees/${id}`, { method: 'DELETE' });
