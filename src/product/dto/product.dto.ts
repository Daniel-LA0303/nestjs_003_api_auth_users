import { IsNotEmpty, IsNumber, Min } from "class-validator";
import { IsNotBlank } from "../decorators/is-not-blank.decorrator";

export class ProductDto{

    @IsNotBlank({message: 'Name cannot be blank'})
    name?: string;

    @IsNumber()
    @IsNotEmpty()
    @Min(10, {message: 'Price must be greater than or equal to 10'})
    price?: number;

}