import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { LocationsGatewayService } from './locations-gateway.service';
import { CreateLocationDto } from './dto/create-location.dto';
import { UpdateLocationDto } from './dto/update-location.dto';

@Controller('locations')
export class LocationsGatewayController {
  constructor(
    private readonly locationsGatewayService: LocationsGatewayService,
  ) {}

  @Post()
  create(@Body() createLocationDto: CreateLocationDto) {
    return this.locationsGatewayService.create(createLocationDto);
  }

  @Get()
  findAll() {
    return this.locationsGatewayService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.locationsGatewayService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateLocationDto: UpdateLocationDto,
  ) {
    return this.locationsGatewayService.update(+id, updateLocationDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.locationsGatewayService.remove(+id);
  }
}
