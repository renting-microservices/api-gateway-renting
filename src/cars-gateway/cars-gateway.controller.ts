import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CarsGatewayService } from './cars-gateway.service';
import { CreateCarsGatewayDto } from './dto/create-cars-gateway.dto';
import { UpdateCarsGatewayDto } from './dto/update-cars-gateway.dto';

@Controller('cars')
export class CarsGatewayController {
  constructor(private readonly carsGatewayService: CarsGatewayService) {}

  @Post()
  create(@Body() createCarsGatewayDto: CreateCarsGatewayDto) {
    return this.carsGatewayService.create(createCarsGatewayDto);
  }

  @Get()
  findAll() {
    return this.carsGatewayService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.carsGatewayService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCarsGatewayDto: UpdateCarsGatewayDto) {
    return this.carsGatewayService.update(+id, updateCarsGatewayDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.carsGatewayService.remove(+id);
  }
}
