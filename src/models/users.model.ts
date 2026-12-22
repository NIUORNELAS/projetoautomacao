export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  age: number; 
gender: string; 
}

export interface UsersResponse {
  users: User[];
  total: number;
  skip: number;
  limit: number;
} 
