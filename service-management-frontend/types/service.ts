// types/service.ts

export interface ServiceRequestStatus {
  ServiceRequestStatusID: number;
  ServiceRequestStatusName: string;
  ServiceRequestStatusSystemName: string;
  Sequence: number;
  Description?: string;
  CssClass?: string;
  IsOpen: boolean;
  IsNoFurtherActionRequired: boolean;
  IsAllowedForTechnician: boolean;
  CreatedAt?: string;
  UpdatedAt?: string;
}

export interface ServiceDept {
  ServiceDeptID: number;
  ServiceDeptName: string;
  CampusID?: number;
  Description?: string;
  CCEmailToCSV?: string;
  IsRequestTitleDisable: boolean;
  CreatedAt?: string;
}

export interface ServiceDeptPerson {
  ServiceDeptPersonID: number;
  ServiceDeptID: number;
  ServiceDeptName?: string;
  StaffID: number;
  StaffName?: string;
  FromDate: string;
  ToDate?: string;
  IsHODStaff: boolean;
  Description?: string;
}

export interface ServiceType {
  ServiceTypeID: number;
  ServiceTypeName: string;
  Description?: string;
  Sequence: number;
  IsForStaff: boolean;
  IsForStudent: boolean;
  CreatedAt?: string;
}

export interface ServiceRequestType {
  ServiceRequestTypeID: number;
  ServiceTypeID: number;
  ServiceTypeName?: string;
  ServiceDeptID: number;
  ServiceDeptName?: string;
  ServiceRequestTypeName: string;
  Description?: string;
  DefaultPriorityLevel: number;
  ReminderDaysAfterAssignment?: number;
  IsMandatoryResource: boolean;
  CreatedAt?: string;
}

export interface ServiceRequestTypeWisePerson {
  ServiceRequestTypeWisePersonID: number;
  ServiceRequestTypeID: number;
  ServiceRequestTypeName?: string;
  StaffID: number;
  StaffName?: string;
  FromDate: string;
  ToDate?: string;
}

export type PriorityLevel = 1 | 2 | 3 | 4;

export const PRIORITY_LABELS: Record<number, string> = {
  1: 'Low',
  2: 'Medium',
  3: 'High',
  4: 'Critical',
};

export const PRIORITY_COLORS: Record<number, string> = {
  1: 'bg-slate-100 text-slate-600',
  2: 'bg-blue-100 text-blue-700',
  3: 'bg-amber-100 text-amber-700',
  4: 'bg-red-100 text-red-700',
};
