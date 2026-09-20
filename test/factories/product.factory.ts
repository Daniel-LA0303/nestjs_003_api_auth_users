import { faker } from '@faker-js/faker';
import { ProductDto } from 'src/product/dto/product.dto';
import { ProductEntity } from 'src/product/entities/product.entity';

export const buildProductDto = (overrides: Partial<ProductDto> = {}): ProductDto => ({
  name: `${faker.commerce.productName()} ${faker.string.alphanumeric(5)}`,
  price: faker.number.int({ min: 10, max: 100 }),
  ...overrides,
});

export const buildProductEntity = (overrides: Partial<ProductEntity> = {}): ProductEntity =>
  Object.assign(new ProductEntity(), {
    id: faker.number.int({ min: 1, max: 100 }),
    ...buildProductDto(),
    ...overrides,
  });