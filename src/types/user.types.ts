export interface IUser {
  id: string;
  email: string;
  name: string;
  companyId: string;
  role: 'admin' | 'dispatcher' | 'driver';
  createdAt: Date;
  updatedAt: Date;
}
