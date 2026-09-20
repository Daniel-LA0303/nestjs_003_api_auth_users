import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductController } from './product.controller';
import { ProductService } from './product.service';
import { ProductEntity } from './entities/product.entity';


@Module({
  imports: [
    TypeOrmModule.forFeature([ProductEntity]) // Registra el repositorio de ProductEntity
  ],
  controllers: [ProductController],
  providers: [ProductService],
  exports: [TypeOrmModule], // Exporta TypeOrmModule si es necesario en otros módulos
})
export class ProductModule {}

