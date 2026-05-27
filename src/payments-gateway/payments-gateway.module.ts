import { Module } from '@nestjs/common';
import { PaymentsGatewayService } from './payments-gateway.service';
import { PaymentsGatewayController } from './payments-gateway.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'PAYMENTS_SERVICE',
        transport: Transport.TCP,
        options: {
          host: 'localhost',
          port: 3003,
        },
      },
    ]),
  ],
  controllers: [PaymentsGatewayController],
  providers: [PaymentsGatewayService],
})
export class PaymentsGatewayModule {}
