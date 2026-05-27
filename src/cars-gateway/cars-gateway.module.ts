import { Module } from '@nestjs/common';
import { CarsGatewayService } from './cars-gateway.service';
import { CarsGatewayController } from './cars-gateway.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'CARS_SERVICE',
        transport: Transport.TCP,
        options: {
          host: 'localhost',
          port: 3001,
        },
      },
    ]),
  ],
  controllers: [CarsGatewayController],
  providers: [CarsGatewayService],
})
export class CarsGatewayModule {}
