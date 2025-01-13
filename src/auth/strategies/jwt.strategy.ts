import { Injectable, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PassportStrategy } from "@nestjs/passport";
import { InjectRepository } from "@nestjs/typeorm";
import { UserEntity } from "src/user/entities/user.entity";
import { ExtractJwt, Strategy } from 'passport-jwt';
import { PayloadInterface } from "../payload.interface";
import { AuthRepository } from "../auth.repository";
import { MessageDto } from "src/common/message.dto";


@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {

    constructor(
        @InjectRepository(UserEntity)
        private readonly authRepository: AuthRepository
    ) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: 'mySecretKey123',  // Aquí defines el secreto directamente
        });
    }

    async validate(payload: PayloadInterface) {
        const { username, email } = payload;
        const usuario = await this.authRepository.findOne({ where: [{ username: username }, { email: email }] });
        
        if (!usuario) {
            throw new UnauthorizedException(new MessageDto('Credentials are incorrect'));
        }
        
        return payload;  // Retorna el payload si el usuario es válido
    }
}
