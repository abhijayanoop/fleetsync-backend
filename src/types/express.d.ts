import { IUser } from './user.types';

declare global {
  namespace Express {
    interface Request {
      user: IUser;
      companyId: string;
    }
  }
}

export {};
