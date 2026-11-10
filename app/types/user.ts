export type UserStatus = "ACTIVE" | "INACTIVE";
export type UserType = "USER" | "ADMIN";

export interface User {
  id: string;
  name: string;
  email: string;
  status: UserStatus;
  type: UserType;
  createdAt: string;
  updatedAt: string;
}
