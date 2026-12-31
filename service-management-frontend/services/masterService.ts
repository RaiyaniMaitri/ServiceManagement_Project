// services/masterService.ts
import api from './api';
import {
  ServiceRequestStatus,
  ServiceDept,
  ServiceDeptPerson,
  ServiceType,
  ServiceRequestType,
  ServiceRequestTypeWisePerson,
} from '@/types/service';

// ─── Service Request Status ───────────────────────────────────────────────────
export const statusService = {
  getAll: () => api.get<ServiceRequestStatus[]>('/serviceRequestStatus'),
  getById: (id: number) => api.get<ServiceRequestStatus>(`/serviceRequestStatus/${id}`),
  create: (data: Omit<ServiceRequestStatus, 'ServiceRequestStatusID'>) =>
    api.post<ServiceRequestStatus>('/serviceRequestStatus', data),
  update: (id: number, data: Partial<ServiceRequestStatus>) =>
    api.put<ServiceRequestStatus>(`/serviceRequestStatus/${id}`, data),
  delete: (id: number) => api.delete(`/serviceRequestStatus/${id}`),
};

// ─── Service Department ───────────────────────────────────────────────────────
export const deptService = {
  getAll: () => api.get<ServiceDept[]>('/serviceDept'),
  getById: (id: number) => api.get<ServiceDept>(`/serviceDept/${id}`),
  create: (data: Omit<ServiceDept, 'ServiceDeptID'>) =>
    api.post<ServiceDept>('/serviceDept', data),
  update: (id: number, data: Partial<ServiceDept>) =>
    api.put<ServiceDept>(`/serviceDept/${id}`, data),
  delete: (id: number) => api.delete(`/serviceDept/${id}`),
};

// ─── Service Department Person ────────────────────────────────────────────────
export const deptPersonService = {
  getAll: () => api.get<ServiceDeptPerson[]>('/serviceDeptPerson'),
  getById: (id: number) => api.get<ServiceDeptPerson>(`/serviceDeptPerson/${id}`),
  create: (data: Omit<ServiceDeptPerson, 'ServiceDeptPersonID'>) =>
    api.post<ServiceDeptPerson>('/serviceDeptPerson', data),
  update: (id: number, data: Partial<ServiceDeptPerson>) =>
    api.put<ServiceDeptPerson>(`/serviceDeptPerson/${id}`, data),
  delete: (id: number) => api.delete(`/serviceDeptPerson/${id}`),
};

// ─── Service Type ─────────────────────────────────────────────────────────────
export const serviceTypeService = {
  getAll: () => api.get<ServiceType[]>('/serviceType'),
  getById: (id: number) => api.get<ServiceType>(`/serviceType/${id}`),
  create: (data: Omit<ServiceType, 'ServiceTypeID'>) =>
    api.post<ServiceType>('/serviceType', data),
  update: (id: number, data: Partial<ServiceType>) =>
    api.put<ServiceType>(`/serviceType/${id}`, data),
  delete: (id: number) => api.delete(`/serviceType/${id}`),
};

// ─── Service Request Type ─────────────────────────────────────────────────────
export const requestTypeService = {
  getAll: () => api.get<ServiceRequestType[]>('/serviceRequestType'),
  getById: (id: number) => api.get<ServiceRequestType>(`/serviceRequestType/${id}`),
  create: (data: Omit<ServiceRequestType, 'ServiceRequestTypeID'>) =>
    api.post<ServiceRequestType>('/serviceRequestType', data),
  update: (id: number, data: Partial<ServiceRequestType>) =>
    api.put<ServiceRequestType>(`/serviceRequestType/${id}`, data),
  delete: (id: number) => api.delete(`/serviceRequestType/${id}`),
};

// ─── Service Request Type Wise Person ────────────────────────────────────────
export const requestTypePersonService = {
  getAll: () => api.get<ServiceRequestTypeWisePerson[]>('/serviceRequestTypeWisePerson'),
  getById: (id: number) =>
    api.get<ServiceRequestTypeWisePerson>(`/serviceRequestTypeWisePerson/${id}`),
  create: (data: Omit<ServiceRequestTypeWisePerson, 'ServiceRequestTypeWisePersonID'>) =>
    api.post<ServiceRequestTypeWisePerson>('/serviceRequestTypeWisePerson', data),
  update: (id: number, data: Partial<ServiceRequestTypeWisePerson>) =>
    api.put<ServiceRequestTypeWisePerson>(`/serviceRequestTypeWisePerson/${id}`, data),
  delete: (id: number) => api.delete(`/serviceRequestTypeWisePerson/${id}`),
};
