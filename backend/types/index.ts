export interface User {
  name: string;
  email: string;
  password: string;
  verified: boolean;
  registeredAt: Date;
  passwordResetAt?: Date;
}
