import { IsEnum } from "class-validator";
import { RolName } from "../rol.enum";


export class CreateRolDto {

    @IsEnum(RolName, {message: 'this field only can be admin or user'})
    rolName: RolName;

}
