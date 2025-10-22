import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ProductService } from './product.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { EventPattern, Payload } from '@nestjs/microservices';

@Controller()
export class ProductMicroServiceController {
  constructor(private readonly productService: ProductService) {}

  @EventPattern("hello")
  async hello(date: string) {
    console.log(date);
  }

  @EventPattern("product")
  create(@Payload() createProductDto: CreateProductDto) {
    return this.productService.create(createProductDto);
  }

  // @Get()
  // findAll() {
  //   return this.productService.findAll();
  // }

  // @Get(':id')
  // findOne(@Param('id') id: string) {
  //   return this.productService.findOne(+id);
  // }

  @EventPattern("updateP")
  update(
    @Payload("id") id: string,
    @Payload() updateProductDto: UpdateProductDto
  ) {
    return this.productService.update(+id, updateProductDto);
  }

  @EventPattern("deletP")
  remove(id: string) {
    return this.productService.remove(+id);
  }
}
