import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import * as request from 'supertest';
import { Connection } from 'typeorm';
import { AppModule } from 'src/app.module';
import { ProductEntity } from 'src/product/entities/product.entity';
import { buildProductDto } from '../factories/product.factory';
import { getDb, loginAs, resetDatabase, seedRolesAndUsers } from './helpers/db.helper';

describe('ProductController (e2e)', () => {
  let app: INestApplication;
  let db: Connection;
  let adminToken: string;
  let userToken: string;

  const auth = (token: string) => ({ Authorization: `Bearer ${token}` });
  const http = () => request(app.getHttpServer());

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication();
    await app.init();

    db = getDb(app);
    await resetDatabase(db);
    await seedRolesAndUsers(db);
    adminToken = await loginAs(app, 'admin');
    userToken = await loginAs(app, 'user');
  });

  beforeEach(async () => {
    await db.getRepository(ProductEntity).clear();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('GET /product', () => {
    it('401 sin token', () => http().get('/product').expect(401));

    it('404 si no hay productos', () =>
      http().get('/product').set(auth(adminToken)).expect(404));

    it.each([['admin'], ['user']])('200 con rol %s', async (who) => {
      const repo = db.getRepository(ProductEntity);
      await repo.save([buildProductDto(), buildProductDto(), buildProductDto()] as ProductEntity[]);

      const token = who === 'admin' ? adminToken : userToken;
      const res = await http().get('/product').set(auth(token)).expect(200);

      expect(res.body).toHaveLength(3);
    });
  });

  describe('POST /product', () => {
    it('401 sin token', () =>
      http().post('/product').send(buildProductDto()).expect(401));

    it('403 con rol user', () =>
      http().post('/product').set(auth(userToken)).send(buildProductDto()).expect(403));

    it('201 con rol admin y persiste en DB', async () => {
      const dto = buildProductDto();

      const res = await http().post('/product').set(auth(adminToken)).send(dto).expect(201);

      expect(res.body.message).toContain(dto.name);
      const saved = await db.getRepository(ProductEntity).findOne({ where: { name: dto.name } });
      expect(saved).toMatchObject({ name: dto.name, price: dto.price });
    });

    it('400 si el nombre ya existe', async () => {
      const dto = buildProductDto();
      await http().post('/product').set(auth(adminToken)).send(dto).expect(201);

      await http().post('/product').set(auth(adminToken)).send(dto).expect(400);
    });

    it('400 si el precio es menor a 10', () =>
      http().post('/product').set(auth(adminToken))
        .send(buildProductDto({ price: 5 })).expect(400));

    it('400 si el nombre está vacío', () =>
      http().post('/product').set(auth(adminToken))
        .send(buildProductDto({ name: '' })).expect(400));
  });
});