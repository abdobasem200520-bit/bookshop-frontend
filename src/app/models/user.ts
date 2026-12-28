export interface IUser {
  name: string;
  email: string;
  password: string;
  role: string;
  image?: string;
  isDeleted: boolean;
  confirmOTP: string;
  resetToken: string;
  createdAt: Date;
  updatedAt: Date;
}

// the admin users list: only the fields the API actually returns
export interface IAdminUser {
  _id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  isConfirmed: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface IUsersApiResponse {
  success: boolean;
  data?: IAdminUser[];
  total: number;
  count: number;
  page?: number;
  limit?: number;
  message?: string;
}
