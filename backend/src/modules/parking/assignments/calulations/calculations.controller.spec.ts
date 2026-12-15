import { Test, TestingModule } from '@nestjs/testing';
import { CalculationsController } from './calculations.controller';
import { CalculationsService } from './calculations.service';

describe('CalculationsController', () => {
  let controller: CalculationsController;
  let service: jest.Mocked<CalculationsService>;

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      controllers: [CalculationsController],
      providers: [
        {
          provide: CalculationsService,
          useValue: {},
        },
      ],
    }).compile();

    controller = module.get<CalculationsController>(CalculationsController);
    service = module.get(CalculationsService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
