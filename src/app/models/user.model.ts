export interface User {
  id?: string;
  username: string;
  email: string;
  mobileNumber: string;
  dateOfBirth: string;
  password?: string;
  createdAt?: Date;
}

export interface LoginRequest {
  emailOrMobile: string;
  password: string;
}

export interface SignupRequest {
  username: string;
  email: string;
  mobileNumber: string;
  dateOfBirth: string;
  password: string;
  confirmPassword: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  user?: User;
  token?: string;
}
