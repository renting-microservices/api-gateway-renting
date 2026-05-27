import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CarsGatewayModule } from './cars-gateway/cars-gateway.module';
import { UsersGatewayModule } from './users-gateway/users-gateway.module';
import { PaymentsGatewayModule } from './payments-gateway/payments-gateway.module';
import { LocationsGatewayModule } from './locations-gateway/locations-gateway.module';

@Module({
  imports: [
    CarsGatewayModule,
    UsersGatewayModule,
    PaymentsGatewayModule,
    LocationsGatewayModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
