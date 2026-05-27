import { Inject, Injectable } from '@nestjs/common';
import { CreateCarsGatewayDto } from './dto/create-cars-gateway.dto';
import { UpdateCarsGatewayDto } from './dto/update-cars-gateway.dto';
import { ClientProxy } from '@nestjs/microservices/client/client-proxy';

@Injectable()
export class CarsGatewayService {
  constructor(
    @Inject('CARS_SERVICE')
    private readonly carsServiceClient: ClientProxy
  ) {}

  create(createCarsGatewayDto: CreateCarsGatewayDto) {
    return this.carsServiceClient.send({ cmd: 'create_car' }, createCarsGatewayDto);
  }

  findAll() {
    return this.carsServiceClient.send({ cmd: 'find_all_cars' }, {});
  }

  findOne(id: number) {
    return this.carsServiceClient.send({ cmd: 'find_car' }, { id });
  }

  update(id: number, updateCarsGatewayDto: UpdateCarsGatewayDto) {
    return this.carsServiceClient.send({ cmd: 'update_car' }, { id, ...updateCarsGatewayDto });
  }

  remove(id: number) {
    return this.carsServiceClient.send({ cmd: 'remove_car' }, { id });
  }
}
