import { PartialType } from '@nestjs/mapped-types';
import { CreateUserGatewayDto } from './create-user-gateway.dto';

export class UpdateUserGatewayDto extends PartialType(CreateUserGatewayDto) {}
