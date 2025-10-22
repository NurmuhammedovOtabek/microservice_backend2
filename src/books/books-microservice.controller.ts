import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from "@nestjs/common";
import { BooksService } from "./books.service";
import { CreateBookDto } from "./dto/create-book.dto";
import { UpdateBookDto } from "./dto/update-book.dto";
import { EventPattern, Payload } from "@nestjs/microservices";

@Controller()
export class BooksMicroServiceController {
  constructor(private readonly booksService: BooksService) {}

  @EventPattern("create_book")
  create(@Payload() createBookDto: CreateBookDto) {
    return this.booksService.create(createBookDto);
  }

  // @Get()
  // findAll() {
  //   return this.booksService.findAll();
  // }

  // @Get(':id')
  // findOne(@Param('id') id: string) {
  //   return this.booksService.findOne(+id);
  // }

  @EventPattern("update_book")
  update(@Payload("id") id: string, @Payload() updateBookDto: UpdateBookDto) {
    return this.booksService.update(+id, updateBookDto);
  }

  @EventPattern("del_book")
  remove(id: string) {
    return this.booksService.remove(+id);
  }
}
