import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { ProductService } from 'src/product/product.service';
import { ProductEntity } from 'src/product/entities/product.entity';
import { buildProductDto, buildProductEntity } from '../../factories/product.factory';

describe('ProductService', () => {
  let service: ProductService;
  const repo = {
    find: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
  };

  beforeEach(async () => {
    jest.resetAllMocks();
    const moduleRef = await Test.createTestingModule({
      providers: [
        ProductService,
        { provide: getRepositoryToken(ProductEntity), useValue: repo },
      ],
    }).compile();
    service = moduleRef.get(ProductService);
  });

  describe('getAll', () => {
    it('devuelve la lista de productos', async () => {
      const list = [buildProductEntity(), buildProductEntity()];
      repo.find.mockResolvedValue(list);

      await expect(service.getAll()).resolves.toEqual(list);
    });

    it('lanza NotFoundException si no hay datos', async () => {
      repo.find.mockResolvedValue([]);

      await expect(service.getAll()).rejects.toThrow(NotFoundException);
    });

    it('el NotFoundException trae el mensaje correcto', async () => {
      repo.find.mockResolvedValue([]);

      await expect(service.getAll()).rejects.toMatchObject({
        response: { message: ['No data in DB'] },
      });
    });
  });

  describe('create', () => {
    it('crea el producto si el nombre no existe', async () => {
      const dto = buildProductDto();
      const entity = buildProductEntity(dto as any);
      repo.findOne.mockResolvedValue(undefined);
      repo.create.mockReturnValue(entity);
      repo.save.mockResolvedValue(entity);

      const result = await service.create(dto);

      expect(repo.create).toHaveBeenCalledWith(dto);
      expect(repo.save).toHaveBeenCalledWith(entity);
      expect(result.message[0]).toContain(dto.name);
    });

    it('lanza BadRequestException si el producto ya existe', async () => {
      const dto = buildProductDto();
      repo.findOne.mockResolvedValue(buildProductEntity(dto as any));

      await expect(service.create(dto)).rejects.toThrow(BadRequestException);
      expect(repo.save).not.toHaveBeenCalled();
    });

    it('el BadRequestException trae el mensaje correcto', async () => {
      const dto = buildProductDto();
      repo.findOne.mockResolvedValue(buildProductEntity(dto as any));

      await expect(service.create(dto)).rejects.toMatchObject({
        response: { message: ['this product already exists'] },
      });
    });
  });
});