import { PartialType } from '@nestjs/mapped-types';
import { CreateCarsGatewayDto } from './create-cars-gateway.dto';

export class UpdateCarsGatewayDto extends PartialType(CreateCarsGatewayDto) {}
