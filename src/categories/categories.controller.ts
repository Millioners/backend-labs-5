import { Controller, Get, Post, Body, Put, Param, Delete, ParseIntPipe, HttpCode, HttpStatus } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { Paginate, type PaginateQuery } from 'nestjs-paginate';
import { Roles } from 'nest-keycloak-connect';
import { ApiBearerAuth } from '@nestjs/swagger';
import { ApiTags, ApiOperation, ApiResponse, ApiOAuth2 } from '@nestjs/swagger';

@ApiTags('Categories')
@ApiOAuth2([])
@Controller('categories')
export class CategoriesController {
  constructor(private readonly service: CategoriesService) {}

  @ApiOperation({ summary: 'Get all categories' })
  @Get()
  @Roles({ roles: ['ProductsApiViewer'] })
  findAll(@Paginate() query: PaginateQuery) {
    return this.service.findAll(query);
  }

  @ApiOperation({ summary: 'Get all products for a specific category' })
  @Get(':categoryId/products')
  @Roles({ roles: ['ProductsApiViewer'] })
  findProducts(@Param('categoryId', ParseIntPipe) categoryId: number, @Paginate() query: PaginateQuery) {
    return this.service.findProductsByCategory(categoryId, query);
  }

  @ApiOperation({ summary: 'Get a specific category' })
  @Get(':categoryId')
  @Roles({ roles: ['ProductsApiViewer'] })
  findOne(@Param('categoryId', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @ApiOperation({ summary: 'Create a new category' })
  @Post()
  @Roles({ roles: ['ProductsApiWriter'] })
  create(@Body() dto: CreateCategoryDto) {
    return this.service.create(dto);
  }

  @ApiOperation({ summary: 'Update a specific category' })
  @Put(':categoryId')
  @Roles({ roles: ['ProductsApiWriter'] })
  update(@Param('categoryId', ParseIntPipe) id: number, @Body() dto: UpdateCategoryDto) {
    return this.service.update(id, dto);
  }

  @ApiOperation({ summary: 'Delete a specific category' })
  @ApiResponse({ status: 204, description: 'Category deleted successfully' })
  @Delete(':categoryId')
  @Roles({ roles: ['ProductsApiWriter'] })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('categoryId', ParseIntPipe) id: number) {
    await this.service.remove(id);
  }
}