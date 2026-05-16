export enum Role {
  Admin = 'Admin',
  Staff = 'Staff',
  User = 'User'
}

export interface User {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  roles: Role[];
  token?: string;
}
