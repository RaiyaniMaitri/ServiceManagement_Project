// types/request.ts

export interface ServiceRequest {
  ServiceRequestID: number;
  ServiceTypeID: number;
  ServiceTypeName?: string;
  ServiceRequestTypeID: number;
  ServiceRequestTypeName?: string;
  ServiceDeptID: number;
  ServiceDeptName?: string;
  Title: string;
  Description: string;
  PriorityLevel: number;
  StatusID: number;
  StatusName?: string;
  StatusCssClass?: string;
  RequestorUserID: number;
  RequestorName?: string;
  AssignedTechnicianID?: number;
  TechnicianName?: string;
  HODUserID?: number;
  HODName?: string;
  CreatedAt: string;
  UpdatedAt?: string;
  ClosedAt?: string;
  Attachments?: Attachment[];
  Replies?: ServiceRequestReply[];
}

export interface ServiceRequestReply {
  ReplyID: number;
  ServiceRequestID: number;
  UserID: number;
  UserName?: string;
  UserRole?: string;
  Message: string;
  StatusID?: number;
  StatusName?: string;
  CreatedAt: string;
  Attachments?: Attachment[];
}

export interface Attachment {
  AttachmentID: number;
  FileName: string;
  FilePath: string;
  FileSize?: number;
  FileType?: string;
  UploadedAt?: string;
}

export interface CreateServiceRequestPayload {
  ServiceTypeID: number;
  ServiceRequestTypeID: number;
  Title: string;
  Description: string;
  PriorityLevel: number;
  Attachments?: File[];
}

export interface CreateReplyPayload {
  ServiceRequestID: number;
  Message: string;
  StatusID?: number;
  Attachments?: File[];
}

export interface RequestFilters {
  StatusID?: number;
  ServiceDeptID?: number;
  PriorityLevel?: number;
  DateFrom?: string;
  DateTo?: string;
  Search?: string;
  Page?: number;
  PageSize?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
