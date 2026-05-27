import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { UsersGatewayService } from './users-gateway.service';
import { CreateUserGatewayDto } from './dto/create-user-gateway.dto';
import { UpdateUserGatewayDto } from './dto/update-user-gateway.dto';

@Controller('users')
export class UsersGatewayController {
  constructor(private readonly usersGatewayService: UsersGatewayService) {}

  @Post()
  create(@Body() createUserGatewayDto: CreateUserGatewayDto) {
    return this.usersGatewayService.create(createUserGatewayDto);
  }

  @Get()
  findAll() {
    return this.usersGatewayService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersGatewayService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateUserGatewayDto: UpdateUserGatewayDto,
  ) {
    return this.usersGatewayService.update(+id, updateUserGatewayDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.usersGatewayService.remove(+id);
  }
}
