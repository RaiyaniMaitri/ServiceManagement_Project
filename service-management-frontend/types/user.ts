// types/user.ts
export interface User {
  UserID: number;
  UserName: string;
  Email: string;
  Role: 'requestor' | 'technician' | 'hod' | 'admin';
  StaffID?: number;
  FullName: string;
  DepartmentID?: number;
  Token?: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  fullName: string;
  email: string;
  password: string;
  role: string;
}

export interface AuthResponse {
  token: string;
  user: User;
  message?: string;
}
