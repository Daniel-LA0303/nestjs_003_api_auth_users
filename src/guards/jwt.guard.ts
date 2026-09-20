import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
  
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}

// Esto llama automáticamente a Passport con la estrategia 'jwt'

//FLUJO
//JwtAuthGuard → Passport → JwtStrategy → Validación → Request.user
  