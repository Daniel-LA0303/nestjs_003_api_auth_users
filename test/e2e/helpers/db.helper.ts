import { INestApplication } from '@nestjs/common';
import { getConnectionToken } from '@nestjs/typeorm';
import * as request from 'supertest';
import { Connection } from 'typeorm';
import { RolEntity } from 'src/rol/entities/rol.entity';
import { RolName } from 'src/rol/rol.enum';
import { UserEntity } from 'src/user/entities/user.entity';

export const TEST_USERS = {
  admin: { name: 'Admin Test', username: 'admin_test', email: 'admin@test.com', password: 'Admin123*' },
  user:  { name: 'User Test',  username: 'user_test',  email: 'user@test.com',  password: 'User123*' },
};

export const getDb = (app: INestApplication): Connection => app.get(getConnectionToken());

export async function resetDatabase(db: Connection) {
  const tables = db.entityMetadatas.map((m) => `"${m.tableName}"`).join(', ');
  await db.query(`TRUNCATE ${tables} RESTART IDENTITY CASCADE`);
}

export async function seedRolesAndUsers(db: Connection) {
  const rolRepo = db.getRepository(RolEntity);
  const userRepo = db.getRepository(UserEntity);

  const adminRol = await rolRepo.save(rolRepo.create({ rolName: RolName.ADMIN }));
  const userRol = await rolRepo.save(rolRepo.create({ rolName: RolName.USER }));

  // UserEntity hashea el password en @BeforeInsert, se guarda en plano aquí
  await userRepo.save(userRepo.create({ ...TEST_USERS.admin, roles: [adminRol] }));
  await userRepo.save(userRepo.create({ ...TEST_USERS.user, roles: [userRol] }));
}

export async function loginAs(
  app: INestApplication,
  who: keyof typeof TEST_USERS,
): Promise<string> {
  const { username, password } = TEST_USERS[who];
  const res = await request(app.getHttpServer()).post('/auth/login').send({ username, password });
  const token = res.body.token ?? res.body.access_token;
  if (!token) {
    throw new Error(`Login falló (${res.status}): ${JSON.stringify(res.body)}`);
  }
  return token;
}