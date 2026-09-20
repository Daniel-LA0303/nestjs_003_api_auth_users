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

        console.log(' 1. validate() llamado por Passport automáticamente');
        console.log(' 2. Payload recibido:', payload);

        const { username, email } = payload;
        const usuario = await this.authRepository.findOne({ where: [{ username: username }, { email: email }] });
        console.log(' 3. Buscando usuario en BD...');

        if (!usuario) {
            console.log('4. Usuario no encontrado en BD');
            throw new UnauthorizedException(new MessageDto('Credentials are incorrect'));
        }

        console.log('5. Usuario válido, retornando payload');
        return payload;  // Retorna el payload si el usuario es válido
    }
}
