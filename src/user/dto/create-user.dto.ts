import { IsEmail, IsString } from "class-validator";
import { IsNotBlank } from "src/product/decorators/is-not-blank.decorrator";


export class CreateUserDto {

    @IsString()
    name: string;

    @IsNotBlank({message: 'this field is required'})
    username: string;

    @IsEmail()
    email: string;

    @IsNotBlank({message: 'this field is required'})
    password: string;

}
