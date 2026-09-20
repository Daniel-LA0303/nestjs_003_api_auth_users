import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { compare } from 'bcryptjs';
import { InjectRepository } from '@nestjs/typeorm';
import { RolEntity } from 'src/rol/entities/rol.entity';
import { RolRepository } from 'src/rol/rol.repository';
import { UserEntity } from 'src/user/entities/user.entity';
import { AuthRepository } from './auth.repository';
import { JwtService } from '@nestjs/jwt';
import { MessageDto } from 'src/common/message.dto';
import { NewUserDto } from './dto/new-user.dto';
import { RolName } from 'src/rol/rol.enum';
import { LoginUserDto } from './dto/login.dto';
import { PayloadInterface } from './payload.interface';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(RolEntity)
    private readonly rolRepository: RolRepository,
    @InjectRepository(UserEntity)
    private readonly authRepository: AuthRepository,
    private readonly jwtService: JwtService
) {}

async getall(): Promise<UserEntity[]> {
    const usuarios = await this.authRepository.find();
    if(!usuarios.length) throw new NotFoundException(new MessageDto('no hay usuarios en la lista'));
    return usuarios;
}

async create(dto: NewUserDto): Promise<any> {
    const {username, email} = dto;

    const exists = await this.authRepository.findOne({where: [{username: username}, {email: email}]});

    if(exists) throw new BadRequestException(new MessageDto('ese usuario ya existe'));
    const rolUser = await this.rolRepository.findOne({where: {rolName: RolName.USER}});

    if(!rolUser) throw new InternalServerErrorException(new MessageDto('los roles aún no han sido creados'));
    const user = this.authRepository.create(dto);
    user.roles = [rolUser];

    await this.authRepository.save(user);
    return new MessageDto('usuario creado');
}

async login(dto: LoginUserDto): Promise<any> {
    const {username} = dto;
    const usuario = await this.authRepository.findOne({
      where: [
          { username: username },
          // { email: username },
      ],
    });

    if(!usuario) return new UnauthorizedException(new MessageDto('no existe el usuario'));
    const passwordOK = await compare(dto.password, usuario.password);

    if(!passwordOK) return new UnauthorizedException(new MessageDto('contraseña errónea'));
    const payload: PayloadInterface = {
        id: usuario.id,
        username: usuario.username,
        email: usuario.email,
        roles: usuario.roles.map(rol => rol.rolName as RolName)
    }
    const token = await this.jwtService.sign(payload);
    return {token};
}
}
