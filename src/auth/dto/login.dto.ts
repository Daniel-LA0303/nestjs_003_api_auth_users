import { IsNotBlank } from "src/product/decorators/is-not-blank.decorrator";


export class LoginUserDto{

    @IsNotBlank({message: 'this field is required'})
    username: string;

    @IsNotBlank({message: 'this field is required'})
    password: string;
}