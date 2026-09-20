import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ProductRepository } from './product.repository';
import { ProductEntity } from './entities/product.entity';
import { MessageDto } from 'src/common/message.dto';
import { ProductDto } from './dto/product.dto';

@Injectable()
export class ProductService {
  
  constructor(@InjectRepository(ProductEntity) private productRepository: ProductRepository) {}
  
  async getAll(): Promise<ProductEntity[]> {
    const list = await this.productRepository.find();
    if(!list.length){
      throw new NotFoundException(new MessageDto('No data in DB'));
    }
    return list;
  }

  async findById(id: number): Promise<ProductEntity> {
    const producto = await this.productRepository.findOne({
      where: { id },
    });
    if (!producto) {
      throw new NotFoundException(new MessageDto('This product does not exist'));
    }
    return producto;
  }
  
async findByName(name: string): Promise<ProductEntity> {
  const producto = await this.productRepository.findOne({
    where: { name: name },
  });
  return producto;
}


async create(dto: ProductDto): Promise<any> {
    const exists = await this.findByName(dto.name);

    if (exists) throw new BadRequestException(new MessageDto('this product already exists'));

    const product = this.productRepository.create(dto);
    await this.productRepository.save(product);
    return new MessageDto(`product ${product.name} cretaed`);
}

async update(id: number, dto: ProductDto): Promise<any> {
    const product = await this.findById(id);
    if (!product)
        throw new NotFoundException(new MessageDto('this product does not exist'));
    const exists = await this.findByName(dto.name);
    if (exists && exists.id !== id) throw new BadRequestException(new MessageDto('ese producto ya existe'));
    dto.name ? product.name = dto.name : product.name = product.name;
    dto.price ? product.price = dto.price : product.price = product.price;
    await this.productRepository.save(product);
    return new MessageDto(`product ${product.name} updated`);
}

async delete(id: number): Promise<any> {
    const product = await this.findById(id);
    console.log(product);
    
    await this.productRepository.delete(id);
    return new MessageDto(`product ${product.name} eliminad`);
}

}
