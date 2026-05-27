import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { LocationsGatewayService } from './locations-gateway.service';
import { LocationsGatewayController } from './locations-gateway.controller';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'LOCATIONS_SERVICE',
        transport: Transport.TCP,
        options: {
          host: 'localhost',
          port: 3004,
        },
      },
    ]),
  ],
  controllers: [LocationsGatewayController],
  providers: [LocationsGatewayService],
})
export class LocationsGatewayModule {}
