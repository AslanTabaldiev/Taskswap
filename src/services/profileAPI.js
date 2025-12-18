import { request } from './api';

export const profileAPI = {
  get: () => request('/profile'),
  
  getMyTasks: () => request('/profile/tasks'),
  
  update: (userData) =>
    request('/profile', { method: 'PUT', body: JSON.stringify(userData) }),
};