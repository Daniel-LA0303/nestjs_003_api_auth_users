import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, Put, UsePipes, ValidationPipe, UseGuards } from '@nestjs/common';
import { ProductService } from './product.service';
import { ProductDto } from './dto/product.dto';
import { RolDecorator } from 'src/decorators/rol.decorator';
import { RolName } from 'src/rol/rol.enum';
import { JwtAuthGuard } from 'src/guards/jwt.guard';
import { RolesGuard } from 'src/guards/rol.guard';

@Controller('product')
export class ProductController {

  constructor(private readonly productService: ProductService) {}

    @RolDecorator(RolName.ADMIN, RolName.USER)
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Get()
    async getAll() {
        return await this.productService.getAll();
    }

    @RolDecorator(RolName.ADMIN, RolName.USER)
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Get(':id')
    async getOne(@Param('id', ParseIntPipe) id: number) {
        return await this.productService.findById(id);
    }

    @RolDecorator(RolName.ADMIN)
    @UseGuards(JwtAuthGuard, RolesGuard)
    @UsePipes(new ValidationPipe({whitelist: true}))
    @Post()
    async create(@Body() dto: ProductDto) {
        return await this.productService.create(dto);
    }
    
    @RolDecorator(RolName.ADMIN)
    @UseGuards(JwtAuthGuard, RolesGuard)
    @UsePipes(new ValidationPipe({whitelist: true}))
    @Put(':id')
    async update(@Param('id', ParseIntPipe) id: number, @Body() dto: ProductDto) {
        return await this.productService.update(id, dto);
    }

    @RolDecorator(RolName.ADMIN)
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Delete(':id')
    async delete(@Param('id', ParseIntPipe) id: number){
        console.log("id received -> ",id);
        
        return await this.productService.delete(id)
    }
}
