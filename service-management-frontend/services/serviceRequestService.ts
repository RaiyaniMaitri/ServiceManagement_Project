// services/serviceRequestService.ts
import api from './api';
import {
  ServiceRequest,
  ServiceRequestReply,
  CreateServiceRequestPayload,
  CreateReplyPayload,
  RequestFilters,
  PaginatedResponse,
} from '@/types/request';

export const serviceRequestService = {
  // ── Requests ──────────────────────────────────────────────────────────────
  getAll: (filters?: RequestFilters) =>
    api.get<PaginatedResponse<ServiceRequest>>('/serviceRequest', { params: filters }),

  getById: (id: number) =>
    api.get<ServiceRequest>(`/serviceRequest/${id}`),

  create: (data: CreateServiceRequestPayload) => {
    const formData = new FormData();
    formData.append('ServiceTypeID', String(data.ServiceTypeID));
    formData.append('ServiceRequestTypeID', String(data.ServiceRequestTypeID));
    formData.append('Title', data.Title);
    formData.append('Description', data.Description);
    formData.append('PriorityLevel', String(data.PriorityLevel));
    if (data.Attachments) {
      data.Attachments.forEach((file) => formData.append('attachments', file));
    }
    return api.post<ServiceRequest>('/serviceRequest', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  update: (id: number, data: Partial<ServiceRequest>) =>
    api.put<ServiceRequest>(`/serviceRequest/${id}`, data),

  assignTechnician: (id: number, technicianID: number) =>
    api.patch(`/serviceRequest/${id}/assign`, { AssignedTechnicianID: technicianID }),

  updateStatus: (id: number, statusID: number) =>
    api.patch(`/serviceRequest/${id}/status`, { StatusID: statusID }),

  delete: (id: number) => api.delete(`/serviceRequest/${id}`),

  // ── Replies ───────────────────────────────────────────────────────────────
  getReplies: (requestId: number) =>
    api.get<ServiceRequestReply[]>(`/serviceRequest/${requestId}/replies`),

  addReply: (data: CreateReplyPayload) => {
    const formData = new FormData();
    formData.append('ServiceRequestID', String(data.ServiceRequestID));
    formData.append('Message', data.Message);
    if (data.StatusID) formData.append('StatusID', String(data.StatusID));
    if (data.Attachments) {
      data.Attachments.forEach((file) => formData.append('attachments', file));
    }
    return api.post<ServiceRequestReply>('/serviceRequestReply', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  // ── Dashboard Stats ───────────────────────────────────────────────────────
  getDashboardStats: () =>
    api.get<{
      total: number;
      pending: number;
      inProgress: number;
      closed: number;
      byDept: { name: string; count: number }[];
      recentRequests: ServiceRequest[];
    }>('/serviceRequest/dashboard/stats'),
};
