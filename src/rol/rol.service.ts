import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateRolDto } from './dto/create-rol.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { RolEntity } from './entities/rol.entity';
import { MessageDto } from 'src/common/message.dto';
import { RolRepository } from './rol.repository';
import { RolName } from './rol.enum';

@Injectable()
export class RolService {

  constructor(
    @InjectRepository(RolEntity)
    private rolRepository: RolRepository
  ) {}

  async create(createRolDto: CreateRolDto) {
    
    const exists = await this.rolRepository.findOne({where: {rolName: createRolDto.rolName as RolName}});
    if (exists) {
      throw new NotFoundException(new MessageDto('this rol already exists'));
    }

    const rol = this.rolRepository.create(createRolDto);
    return this.rolRepository.save(rol);

  }

  async findAll(): Promise<RolEntity[]> {

    const roles = await this.rolRepository.find();

    if (!roles.length) {
      throw new NotFoundException(new MessageDto('No data in DB'));
    }

    return roles;
  }

  
}
