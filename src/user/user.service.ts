import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { In } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from './entities/user.entity';
import { UserRepository } from './user.repository';
import { RolEntity } from 'src/rol/entities/rol.entity';
import { RolRepository } from 'src/rol/rol.repository';
import { MessageDto } from 'src/common/message.dto';
import { RolName } from 'src/rol/rol.enum';

@Injectable()
export class UserService {

  constructor(
    @InjectRepository(UserEntity)
    private userRepository: UserRepository,

    @InjectRepository(RolEntity)
    private rolRepository: RolRepository

  ) {}

  async create(dto: CreateUserDto): Promise<any> {
    const {username, email} = dto;
    const exists = await this.userRepository.findOne({where: [{username: username}, {email: email}]});

    if(exists) throw new BadRequestException(new MessageDto('this user already exists'));

    const rolAdmin = await this.rolRepository.findOne({where: {rolName: RolName.ADMIN}});
    const rolUser = await this.rolRepository.findOne({where: {rolName: RolName.USER}});
    
    if(!rolAdmin || !rolUser) throw new InternalServerErrorException(new MessageDto('Roles have not been created'));
    
    const admin = this.userRepository.create(dto);
    admin.roles = [rolAdmin, rolUser];

    await this.userRepository.save(admin);
    return new MessageDto('User created successfully');
}

  async findAll(): Promise<UserEntity[]> {

    const users = await this.userRepository.find();

    if(users.length === 0) {
      throw new NotFoundException('No data users');
    }

    return users;
  }


}
