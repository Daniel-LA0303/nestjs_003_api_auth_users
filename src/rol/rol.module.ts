import { Module } from '@nestjs/common';
import { RolService } from './rol.service';
import { RolController } from './rol.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RolEntity } from './entities/rol.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([RolEntity]) // Registra el repositorio de RolEntity
  ],
  controllers: [RolController],
  providers: [RolService],
  exports: [TypeOrmModule], // Exporta TypeOrmModule si es necesario en otros módulos
})
export class RolModule {}
