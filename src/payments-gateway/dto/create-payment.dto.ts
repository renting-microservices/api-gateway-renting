export class CreatePaymentDto {
  bookingId: number;
  amount: number;
  status: string;
  paymentMethod: string;
}
