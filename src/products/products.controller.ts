import { Controller, Get, Post, Body, Put, Param, Delete, ParseIntPipe, HttpCode, HttpStatus } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiOAuth2 } from '@nestjs/swagger';
import { Paginate, type PaginateQuery } from 'nestjs-paginate';
import { Roles } from 'nest-keycloak-connect';

@ApiTags('Products')
@ApiOAuth2([])
@Controller('products')
export class ProductsController {
  constructor(private readonly service: ProductsService) {}

  @ApiOperation({ summary: 'Get all products' })
  @Get()
  @Roles({ roles: ['ProductsApiViewer'] })
  findAll(@Paginate() query: PaginateQuery) {
    return this.service.findAll(query);
  }

  @ApiOperation({ summary: 'Get a specific product' })
  @Get(':productId')
  @Roles({ roles: ['ProductsApiViewer'] })
  findOne(@Param('productId', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @ApiOperation({ summary: 'Create a new product' })
  @Post()
  @Roles({ roles: ['ProductsApiWriter'] })
  create(@Body() dto: CreateProductDto) {
    return this.service.create(dto);
  }

  @ApiOperation({ summary: 'Update a specific product' })
  @Put(':productId')
  @Roles({ roles: ['ProductsApiWriter'] })
  update(@Param('productId', ParseIntPipe) id: number, @Body() dto: UpdateProductDto) {
    return this.service.update(id, dto);
  }

  @ApiOperation({ summary: 'Delete a specific product' })
  @ApiResponse({ status: 204, description: 'Product deleted successfully' })
  @Delete(':productId')
  @Roles({ roles: ['ProductsApiWriter'] })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('productId', ParseIntPipe) id: number) {
    await this.service.remove(id);
  }
}