import { Test, TestingModule } from '@nestjs/testing';
import { CarsGatewayController } from './cars-gateway.controller';
import { CarsGatewayService } from './cars-gateway.service';

describe('CarsGatewayController', () => {
  let controller: CarsGatewayController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CarsGatewayController],
      providers: [CarsGatewayService],
    }).compile();

    controller = module.get<CarsGatewayController>(CarsGatewayController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
