export interface User {
  id: string;
  email: string;
  name: string;
}

export type AuthStatus = 'loading' | 'authenticated' | 'unauthenticated';
