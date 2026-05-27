import { Test, TestingModule } from '@nestjs/testing';
import { CarsGatewayService } from './cars-gateway.service';

describe('CarsGatewayService', () => {
  let service: CarsGatewayService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CarsGatewayService],
    }).compile();

    service = module.get<CarsGatewayService>(CarsGatewayService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
