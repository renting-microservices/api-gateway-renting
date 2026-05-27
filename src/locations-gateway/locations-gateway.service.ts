import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { CreateLocationDto } from './dto/create-location.dto';
import { UpdateLocationDto } from './dto/update-location.dto';

@Injectable()
export class LocationsGatewayService {
  constructor(@Inject('LOCATIONS_SERVICE') private locationsClient: ClientProxy) {}

  create(createLocationDto: CreateLocationDto) {
    return this.locationsClient.send({ cmd: 'create_location' }, createLocationDto);
  }

  findAll() {
    return this.locationsClient.send({ cmd: 'find_all_locations' }, {});
  }

  findOne(id: number) {
    return this.locationsClient.send({ cmd: 'find_location' }, { id });
  }

  update(id: number, updateLocationDto: UpdateLocationDto) {
    return this.locationsClient.send(
      { cmd: 'update_location' },
      { id, updateLocationDto }
    );
  }

  remove(id: number) {
    return this.locationsClient.send({ cmd: 'remove_location' }, { id });
  }
}
