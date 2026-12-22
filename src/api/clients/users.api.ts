import { APIRequestContext, APIResponse } from '@playwright/test';

export class UsersApi {
  constructor(private readonly request: APIRequestContext) {}

  async getUsers(): Promise<APIResponse> {
    return this.request.get('/users');
  }

  async getUserById(id: number | string){
    return this.request.get(`/users/${id}`); 
 }

} 
