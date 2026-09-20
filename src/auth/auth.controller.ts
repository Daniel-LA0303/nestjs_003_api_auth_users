import { Controller, Get, Post, Body, Patch, Param, Delete, ValidationPipe, UsePipes } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { NewUserDto } from './dto/new-user.dto';
import { LoginUserDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Get()
  getAll() {
      return this.authService.getall();
  }

  @UsePipes(new ValidationPipe({whitelist: true}))
  @Post('new')
  create(@Body() dto: NewUserDto) {
      return this.authService.create(dto);
  }

  @UsePipes(new ValidationPipe({whitelist: true}))
  @Post('login')
  login(@Body() dto: LoginUserDto) {
      return this.authService.login(dto);
  }
}
