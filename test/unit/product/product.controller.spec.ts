import { Test } from '@nestjs/testing';
import { ProductController } from 'src/product/product.controller';
import { ProductService } from 'src/product/product.service';
import { JwtAuthGuard } from 'src/guards/jwt.guard';
import { RolesGuard } from 'src/guards/rol.guard';
import { buildProductDto, buildProductEntity } from '../../factories/product.factory';

describe('ProductController', () => {
  let controller: ProductController;
  const service = { create: jest.fn(), getAll: jest.fn() };

  beforeEach(async () => {
    jest.resetAllMocks();
    const moduleRef = await Test.createTestingModule({
      controllers: [ProductController],
      providers: [{ provide: ProductService, useValue: service }],
    })
      // overide guards
      .overrideGuard(JwtAuthGuard).useValue({ canActivate: () => true })
      .overrideGuard(RolesGuard).useValue({ canActivate: () => true })
      .compile();

    controller = moduleRef.get(ProductController);
  });

  it('getAll delega en el service', async () => {
    const list = [buildProductEntity()];
    service.getAll.mockResolvedValue(list);

    await expect(controller.getAll()).resolves.toBe(list);
  });

  it('create delega en el service con el dto', async () => {
    const dto = buildProductDto();
    service.create.mockResolvedValue({ message: 'ok' });

    await controller.create(dto);

    expect(service.create).toHaveBeenCalledWith(dto);
  });
});