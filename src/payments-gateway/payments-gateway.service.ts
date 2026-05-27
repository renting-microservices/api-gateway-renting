import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { UpdatePaymentDto } from './dto/update-payment.dto';

@Injectable()
export class PaymentsGatewayService {
  constructor(@Inject('PAYMENTS_SERVICE') private paymentsClient: ClientProxy) {}

  create(createPaymentDto: CreatePaymentDto) {
    return this.paymentsClient.send({ cmd: 'create_payment' }, createPaymentDto);
  }

  findAll() {
    return this.paymentsClient.send({ cmd: 'find_all_payments' }, {});
  }

  findOne(id: number) {
    return this.paymentsClient.send({ cmd: 'find_payment' }, { id });
  }

  update(id: number, updatePaymentDto: UpdatePaymentDto) {
    return this.paymentsClient.send(
      { cmd: 'update_payment' },
      { id, ...updatePaymentDto }
    );
  }

  remove(id: number) {
    return this.paymentsClient.send({ cmd: 'remove_payment' }, { id });
  }
}
