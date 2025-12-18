import { request } from './api';

export const tasksAPI = {
    getAll: () => request('/tasks'),

    create: (taskData) =>
        request('/tasks', { method: 'POST', body: JSON.stringify(taskData) }),

    delete: (id) =>
        request(`/tasks/${id}`, { method: 'DELETE' }),

    respond: (id, message) =>
        request(`/tasks/${id}/respond`, { method: 'POST', body: JSON.stringify({ message }) }),

    getResponses: (taskId) => request(`/tasks/${taskId}/responses`),

    acceptResponse: (taskId, responseId) =>
        request(`/tasks/${taskId}/responses/${responseId}/accept`, {
            method: "POST",
        }),

    rejectResponse: (taskId, responseId) =>
        request(`/tasks/${taskId}/responses/${responseId}/reject`, { method: "POST" }),
};