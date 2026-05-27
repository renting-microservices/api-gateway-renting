import { Inject, Injectable } from '@nestjs/common';
import { CreateUserGatewayDto } from './dto/create-user-gateway.dto';
import { UpdateUserGatewayDto } from './dto/update-user-gateway.dto';
import { ClientProxy } from '@nestjs/microservices/client/client-proxy';

@Injectable()
export class UsersGatewayService {
  constructor(
    @Inject('USERS_SERVICE')
    private readonly usersServiceClient: ClientProxy,
  ) {}

  create(createUserGatewayDto: CreateUserGatewayDto) {
    return this.usersServiceClient.send(
      { cmd: 'create_user' },
      createUserGatewayDto,
    );
  }

  findAll() {
    return this.usersServiceClient.send({ cmd: 'find_all_users' }, {});
  }

  findOne(id: number) {
    return this.usersServiceClient.send({ cmd: 'find_user' }, { id });
  }

  update(id: number, updateUserGatewayDto: UpdateUserGatewayDto) {
    return this.usersServiceClient.send({ cmd: 'update_user' }, {
      id,
      ...updateUserGatewayDto,
    });
  }

  remove(id: number) {
    return this.usersServiceClient.send({ cmd: 'remove_user' }, { id });
  }
}
