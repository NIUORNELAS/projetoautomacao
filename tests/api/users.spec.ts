import { test, expect } from '@playwright/test';
import { UsersApi } from '../../src/api/clients/users.api';
import { UsersResponseSchema } from '../../src/schemas/users.schema';
// importe errado pois a pasta está com outro nome agoraimport { UsersResponse } from '../../src/models/users.model';

test.describe('Users API', () => {
  // teste referente a validação do retorno 200
  test('Validação retorno 200 / header', async ({ request }) => {

    const usersApi = new UsersApi(request); // Constante criada para instanciar a classe UserApi  
    const response = await usersApi.getUsers(); // Serve para chamar o método getUser que está na classe UserApi 
    
    // validações do teste acima de retorno 200 / header
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');
    
    // const errado pois náo existe mais const responseBody = await response.json() as UsersResponse;
  const responseBody = UsersResponseSchema.parse(await response.json());
 
   expect(responseBody.users).toBeInstanceOf(Array); 
   expect(responseBody.users.length).toBeGreaterThan(0); 
   expect(responseBody.total).toBeGreaterThan(0); 
  
      const firstUser= responseBody.users[0];
  expect(firstUser.id).toBeDefined;
  expect(firstUser.email).toBeDefined();
     expect(firstUser.email).toContain('@');
expect(firstUser.firstName).toBe('Emily');

// teste para verificar se o contain passa se tiver definido como letra minuscula e o retorno da api retornar maiuscula 
expect(firstUser.firstName).toContain('Emi');

expect(firstUser.age).toBe(29);
expect(firstUser.gender ).toBe('female');
/*expect(firstUser).toMatchObject({
      id: expect.any(Number),
      firstName: expect.any(String),
      lastName: expect.any(String),
      email: expect.stringContaining('@'),
      age: expect.any(Number),
      gender: expect.any(Number),
    }); validações de contrato no código*/
  });

  // validação de um test negativo
  test('Validar retorno 404', async ({ request }) => {
    const usersApi = new UsersApi(request);
    const response = await usersApi.getUserById(99999);
    expect(response.status()).toBe(404);
    
    const body = await response.json();
    expect(body.message).toContain('not found');

  }); 
  
});