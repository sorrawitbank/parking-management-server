import { Test, TestingModule } from '@nestjs/testing';
import { CalculationsService } from './calculations.service';

describe('CalculationsService', () => {
  let service: CalculationsService;

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [CalculationsService],
    }).compile();

    service = module.get<CalculationsService>(CalculationsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('calculateFee', () => {
    const monthlyFee = 1000;

    it('assigned date is the first day of the month', () => {
      const result = service.calculateFee(monthlyFee, new Date('2026-01-01'));
      expect(result).toEqual({ '2026-01-01': 1000 });
    });

    it('assigned date is the second day of the month', () => {
      const result = service.calculateFee(monthlyFee, new Date('2026-01-02'));
      expect(result).toEqual({ '2026-01-01': 1000 });
    });

    it('assigned date is the third day of the month', () => {
      const result = service.calculateFee(monthlyFee, new Date('2026-01-03'));
      expect(result).toEqual({ '2026-01-01': 1000 });
    });

    it('assigned date is the fourth day of the month', () => {
      const result = service.calculateFee(monthlyFee, new Date('2026-01-04'));
      expect(result).toEqual({ '2026-01-01': 900 });
    });

    it('assigned date is the fifth day of the month', () => {
      const result = service.calculateFee(monthlyFee, new Date('2026-01-05'));
      expect(result).toEqual({ '2026-01-01': 900 });
    });

    it('assigned date is the sixth day of the month', () => {
      const result = service.calculateFee(monthlyFee, new Date('2026-01-06'));
      expect(result).toEqual({ '2026-01-01': 900 });
    });

    it('assigned date is the seventh day of the month', () => {
      const result = service.calculateFee(monthlyFee, new Date('2026-01-07'));
      expect(result).toEqual({ '2026-01-01': 800 });
    });

    it('assigned date is the eighth day of the month', () => {
      const result = service.calculateFee(monthlyFee, new Date('2026-01-08'));
      expect(result).toEqual({ '2026-01-01': 800 });
    });

    it('assigned date is the ninth day of the month', () => {
      const result = service.calculateFee(monthlyFee, new Date('2026-01-09'));
      expect(result).toEqual({ '2026-01-01': 800 });
    });

    it('assigned date is the tenth day of the month', () => {
      const result = service.calculateFee(monthlyFee, new Date('2026-01-10'));
      expect(result).toEqual({ '2026-01-01': 700 });
    });

    it('assigned date is the eleventh day of the month', () => {
      const result = service.calculateFee(monthlyFee, new Date('2026-01-11'));
      expect(result).toEqual({ '2026-01-01': 700 });
    });

    it('assigned date is the twelfth day of the month', () => {
      const result = service.calculateFee(monthlyFee, new Date('2026-01-12'));
      expect(result).toEqual({ '2026-01-01': 700 });
    });

    it('assigned date is the thirteenth day of the month', () => {
      const result = service.calculateFee(monthlyFee, new Date('2026-01-13'));
      expect(result).toEqual({ '2026-01-01': 600 });
    });

    it('assigned date is the fourteenth day of the month', () => {
      const result = service.calculateFee(monthlyFee, new Date('2026-01-14'));
      expect(result).toEqual({ '2026-01-01': 600 });
    });

    it('assigned date is the fifteenth day of the month', () => {
      const result = service.calculateFee(monthlyFee, new Date('2026-01-15'));
      expect(result).toEqual({ '2026-01-01': 600 });
    });

    it('assigned date is the sixteenth day of the month', () => {
      const result = service.calculateFee(monthlyFee, new Date('2026-01-16'));
      expect(result).toEqual({ '2026-01-01': 500 });
    });

    it('assigned date is the seventeenth day of the month', () => {
      const result = service.calculateFee(monthlyFee, new Date('2026-01-17'));
      expect(result).toEqual({ '2026-01-01': 500 });
    });

    it('assigned date is the eighteenth day of the month', () => {
      const result = service.calculateFee(monthlyFee, new Date('2026-01-18'));
      expect(result).toEqual({ '2026-01-01': 500 });
    });

    it('assigned date is the nineteenth day of the month', () => {
      const result = service.calculateFee(monthlyFee, new Date('2026-01-19'));
      expect(result).toEqual({ '2026-01-01': 400 });
    });

    it('assigned date is the twentieth day of the month', () => {
      const result = service.calculateFee(monthlyFee, new Date('2026-01-20'));
      expect(result).toEqual({ '2026-01-01': 400 });
    });

    it('assigned date is the twenty-first day of the month', () => {
      const result = service.calculateFee(monthlyFee, new Date('2026-01-21'));
      expect(result).toEqual({ '2026-01-01': 400 });
    });

    it('assigned date is the twenty-second day of the month', () => {
      const result = service.calculateFee(monthlyFee, new Date('2026-01-22'));
      expect(result).toEqual({ '2026-01-01': 300, '2026-02-01': 1000 });
    });

    it('assigned date is the twenty-third day of the month', () => {
      const result = service.calculateFee(monthlyFee, new Date('2026-01-23'));
      expect(result).toEqual({ '2026-01-01': 300, '2026-02-01': 1000 });
    });

    it('assigned date is the twenty-fourth day of the month', () => {
      const result = service.calculateFee(monthlyFee, new Date('2026-01-24'));
      expect(result).toEqual({ '2026-01-01': 300, '2026-02-01': 1000 });
    });

    it('assigned date is the twenty-fifth day of the month', () => {
      const result = service.calculateFee(monthlyFee, new Date('2026-01-25'));
      expect(result).toEqual({ '2026-01-01': 0, '2026-02-01': 1000 });
    });

    it('assigned date is the twenty-sixth day of the month', () => {
      const result = service.calculateFee(monthlyFee, new Date('2026-01-26'));
      expect(result).toEqual({ '2026-01-01': 0, '2026-02-01': 1000 });
    });

    it('assigned date is the twenty-seventh day of the month', () => {
      const result = service.calculateFee(monthlyFee, new Date('2026-01-27'));
      expect(result).toEqual({ '2026-01-01': 0, '2026-02-01': 1000 });
    });

    it('assigned date is the twenty-eighth day of the month', () => {
      const result = service.calculateFee(monthlyFee, new Date('2026-01-28'));
      expect(result).toEqual({ '2026-01-01': 0, '2026-02-01': 1000 });
    });

    it('assigned date is the twenty-ninth day of the month', () => {
      const result = service.calculateFee(monthlyFee, new Date('2026-01-29'));
      expect(result).toEqual({ '2026-01-01': 0, '2026-02-01': 1000 });
    });

    it('assigned date is the thirtieth day of the month', () => {
      const result = service.calculateFee(monthlyFee, new Date('2026-01-30'));
      expect(result).toEqual({ '2026-01-01': 0, '2026-02-01': 1000 });
    });

    it('assigned date is the thirty-first day of the month', () => {
      const result = service.calculateFee(monthlyFee, new Date('2026-01-31'));
      expect(result).toEqual({ '2026-01-01': 0, '2026-02-01': 1000 });
    });
  });

  describe('calculateCancelFee', () => {
    const monthlyFee = 1000;

    describe('ended date is more than paid until month', () => {
      it('ended date is the first day of the month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-01-01'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({ '2026-01-01': 0 });
      });

      it('ended date is the second day of the month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-01-02'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({ '2026-01-01': 0 });
      });

      it('ended date is the third day of the month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-01-03'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({ '2026-01-01': 0 });
      });

      it('ended date is the fourth day of the month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-01-04'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({ '2026-01-01': 0 });
      });

      it('ended date is the fifth day of the month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-01-05'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({ '2026-01-01': 0 });
      });

      it('ended date is the sixth day of the month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-01-06'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({ '2026-01-01': 0 });
      });

      it('ended date is the seventh day of the month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-01-07'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({ '2026-01-01': 0 });
      });

      it('ended date is the eighth day of the month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-01-08'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({ '2026-01-01': 200 });
      });

      it('ended date is the ninth day of the month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-01-09'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({ '2026-01-01': 300 });
      });

      it('ended date is the tenth day of the month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-01-10'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({ '2026-01-01': 300 });
      });

      it('ended date is the eleventh day of the month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-01-11'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({ '2026-01-01': 300 });
      });

      it('ended date is the twelfth day of the month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-01-12'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({ '2026-01-01': 400 });
      });

      it('ended date is the thirteenth day of the month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-01-13'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({ '2026-01-01': 400 });
      });

      it('ended date is the fourteenth day of the month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-01-14'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({ '2026-01-01': 400 });
      });

      it('ended date is the fifteenth day of the month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-01-15'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({ '2026-01-01': 500 });
      });

      it('ended date is the sixteenth day of the month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-01-16'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({ '2026-01-01': 500 });
      });

      it('ended date is the seventeenth day of the month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-01-17'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({ '2026-01-01': 500 });
      });

      it('ended date is the eighteenth day of the month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-01-18'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({ '2026-01-01': 600 });
      });

      it('ended date is the nineteenth day of the month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-01-19'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({ '2026-01-01': 600 });
      });

      it('ended date is the twentieth day of the month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-01-20'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({ '2026-01-01': 600 });
      });

      it('ended date is the twenty-first day of the month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-01-21'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({ '2026-01-01': 700 });
      });

      it('ended date is the twenty-second day of the month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-01-22'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({ '2026-01-01': 700 });
      });

      it('ended date is the twenty-third day of the month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-01-23'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({ '2026-01-01': 700 });
      });

      it('ended date is the twenty-fourth day of the month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-01-24'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({ '2026-01-01': 800 });
      });

      it('ended date is the twenty-fifth day of the month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-01-25'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({ '2026-01-01': 800 });
      });

      it('ended date is the twenty-sixth day of the month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-01-26'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({ '2026-01-01': 800 });
      });

      it('ended date is the twenty-seventh day of the month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-01-27'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({ '2026-01-01': 900 });
      });

      it('ended date is the twenty-eighth day of the month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-01-28'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({ '2026-01-01': 900 });
      });

      it('ended date is the twenty-ninth day of the month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-01-29'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({ '2026-01-01': 900 });
      });

      it('ended date is the thirtieth day of the month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-01-30'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({ '2026-01-01': 1000 });
      });

      it('ended date is the thirty-first day of the month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-01-31'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({ '2026-01-01': 1000 });
      });

      it('ended date is the first day of the next month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-01'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({ '2026-01-01': 1000, '2026-02-01': 0 });
      });

      it('ended date is the second day of the next month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-02'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({ '2026-01-01': 1000, '2026-02-01': 0 });
      });

      it('ended date is the third day of the next month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-03'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({ '2026-01-01': 1000, '2026-02-01': 0 });
      });

      it('ended date is the fourth day of the next month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-04'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({ '2026-01-01': 1000, '2026-02-01': 0 });
      });

      it('ended date is the fifth day of the next month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-05'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({ '2026-01-01': 1000, '2026-02-01': 0 });
      });

      it('ended date is the sixth day of the next month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-06'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({ '2026-01-01': 1000, '2026-02-01': 0 });
      });

      it('ended date is the seventh day of the next month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-07'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({ '2026-01-01': 1000, '2026-02-01': 0 });
      });

      it('ended date is the eighth day of the next month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-08'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({ '2026-01-01': 1000, '2026-02-01': 200 });
      });

      it('ended date is the ninth day of the next month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-09'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({ '2026-01-01': 1000, '2026-02-01': 300 });
      });

      it('ended date is the tenth day of the next month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-10'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({ '2026-01-01': 1000, '2026-02-01': 300 });
      });

      it('ended date is the sixteenth day of the next 5 month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-06-16'),
          new Date('2025-12-31'),
        );
        expect(result).toEqual({
          '2026-01-01': 1000,
          '2026-02-01': 1000,
          '2026-03-01': 1000,
          '2026-04-01': 1000,
          '2026-05-01': 1000,
          '2026-06-01': 500,
        });
      });
    });

    describe('ended date is less than or equal to paid until month', () => {
      it('ended date is the twenty-eighth day of the 28-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-28'),
          new Date('2026-02-28'),
        );
        expect(result).toEqual({ '2026-02-01': -0 });
      });

      it('ended date is the twenty-seventh day of the 28-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-27'),
          new Date('2026-02-28'),
        );
        expect(result).toEqual({ '2026-02-01': -0 });
      });

      it('ended date is the twenty-sixth day of the 28-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-26'),
          new Date('2026-02-28'),
        );
        expect(result).toEqual({ '2026-02-01': -0 });
      });

      it('ended date is the twenty-fifth day of the 28-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-25'),
          new Date('2026-02-28'),
        );
        expect(result).toEqual({ '2026-02-01': -100 });
      });

      it('ended date is the twenty-fourth day of the 28-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-24'),
          new Date('2026-02-28'),
        );
        expect(result).toEqual({ '2026-02-01': -100 });
      });

      it('ended date is the twenty-third day of the 28-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-23'),
          new Date('2026-02-28'),
        );
        expect(result).toEqual({ '2026-02-01': -100 });
      });

      it('ended date is the twenty-second day of the 28-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-22'),
          new Date('2026-02-28'),
        );
        expect(result).toEqual({ '2026-02-01': -200 });
      });

      it('ended date is the twenty-first day of the 28-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-21'),
          new Date('2026-02-28'),
        );
        expect(result).toEqual({ '2026-02-01': -200 });
      });

      it('ended date is the twentieth day of the 28-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-20'),
          new Date('2026-02-28'),
        );
        expect(result).toEqual({ '2026-02-01': -200 });
      });

      it('ended date is the nineteenth day of the 28-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-19'),
          new Date('2026-02-28'),
        );
        expect(result).toEqual({ '2026-02-01': -300 });
      });

      it('ended date is the eighteenth day of the 28-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-18'),
          new Date('2026-02-28'),
        );
        expect(result).toEqual({ '2026-02-01': -300 });
      });

      it('ended date is the seventeenth day of the 28-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-17'),
          new Date('2026-02-28'),
        );
        expect(result).toEqual({ '2026-02-01': -300 });
      });

      it('ended date is the sixteenth day of the 28-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-16'),
          new Date('2026-02-28'),
        );
        expect(result).toEqual({ '2026-02-01': -400 });
      });

      it('ended date is the fifteenth day of the 28-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-15'),
          new Date('2026-02-28'),
        );
        expect(result).toEqual({ '2026-02-01': -400 });
      });

      it('ended date is the fourteenth day of the 28-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-14'),
          new Date('2026-02-28'),
        );
        expect(result).toEqual({ '2026-02-01': -400 });
      });

      it('ended date is the thirteenth day of the 28-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-13'),
          new Date('2026-02-28'),
        );
        expect(result).toEqual({ '2026-02-01': -500 });
      });

      it('ended date is the twelfth day of the 28-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-12'),
          new Date('2026-02-28'),
        );
        expect(result).toEqual({ '2026-02-01': -500 });
      });

      it('ended date is the eleventh day of the 28-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-11'),
          new Date('2026-02-28'),
        );
        expect(result).toEqual({ '2026-02-01': -500 });
      });

      it('ended date is the tenth day of the 28-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-10'),
          new Date('2026-02-28'),
        );
        expect(result).toEqual({ '2026-02-01': -600 });
      });

      it('ended date is the ninth day of the 28-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-09'),
          new Date('2026-02-28'),
        );
        expect(result).toEqual({ '2026-02-01': -600 });
      });

      it('ended date is the eighth day of the 28-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-08'),
          new Date('2026-02-28'),
        );
        expect(result).toEqual({ '2026-02-01': -600 });
      });

      it('ended date is the seventh day of the 28-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-07'),
          new Date('2026-02-28'),
        );
        expect(result).toEqual({ '2026-02-01': -1000 });
      });

      it('ended date is the sixth day of the 28-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-06'),
          new Date('2026-02-28'),
        );
        expect(result).toEqual({ '2026-02-01': -1000 });
      });

      it('ended date is the fifth day of the 28-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-05'),
          new Date('2026-02-28'),
        );
        expect(result).toEqual({ '2026-02-01': -1000 });
      });

      it('ended date is the fourth day of the 28-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-04'),
          new Date('2026-02-28'),
        );
        expect(result).toEqual({ '2026-02-01': -1000 });
      });

      it('ended date is the third day of the 28-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-03'),
          new Date('2026-02-28'),
        );
        expect(result).toEqual({ '2026-02-01': -1000 });
      });

      it('ended date is the second day of the 28-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-02'),
          new Date('2026-02-28'),
        );
        expect(result).toEqual({ '2026-02-01': -1000 });
      });

      it('ended date is the first day of the 28-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-01'),
          new Date('2026-02-28'),
        );
        expect(result).toEqual({ '2026-02-01': -1000 });
      });

      it('ended date is the thirty-first day of the 31-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-03-31'),
          new Date('2026-03-31'),
        );
        expect(result).toEqual({ '2026-03-01': -0 });
      });

      it('ended date is the thirtieth day of the 31-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-03-30'),
          new Date('2026-03-31'),
        );
        expect(result).toEqual({ '2026-03-01': -0 });
      });

      it('ended date is the twenty-ninth day of the 31-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-03-29'),
          new Date('2026-03-31'),
        );
        expect(result).toEqual({ '2026-03-01': -0 });
      });

      it('ended date is the twenty-eighth day of the 31-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-03-28'),
          new Date('2026-03-31'),
        );
        expect(result).toEqual({ '2026-03-01': -100 });
      });

      it('ended date is the twenty-seventh day of the 31-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-03-27'),
          new Date('2026-03-31'),
        );
        expect(result).toEqual({ '2026-03-01': -100 });
      });

      it('ended date is the twenty-sixth day of the 31-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-03-26'),
          new Date('2026-03-31'),
        );
        expect(result).toEqual({ '2026-03-01': -100 });
      });

      it('ended date is the twenty-fifth day of the 31-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-03-25'),
          new Date('2026-03-31'),
        );
        expect(result).toEqual({ '2026-03-01': -200 });
      });

      it('ended date is the twenty-fourth day of the 31-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-03-24'),
          new Date('2026-03-31'),
        );
        expect(result).toEqual({ '2026-03-01': -200 });
      });

      it('ended date is the twenty-third day of the 31-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-03-23'),
          new Date('2026-03-31'),
        );
        expect(result).toEqual({ '2026-03-01': -200 });
      });

      it('ended date is the twenty-second day of the 31-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-03-22'),
          new Date('2026-03-31'),
        );
        expect(result).toEqual({ '2026-03-01': -300 });
      });

      it('ended date is the twenty-first day of the 31-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-03-21'),
          new Date('2026-03-31'),
        );
        expect(result).toEqual({ '2026-03-01': -300 });
      });

      it('ended date is the twentieth day of the 31-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-03-20'),
          new Date('2026-03-31'),
        );
        expect(result).toEqual({ '2026-03-01': -300 });
      });

      it('ended date is the nineteenth day of the 31-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-03-19'),
          new Date('2026-03-31'),
        );
        expect(result).toEqual({ '2026-03-01': -400 });
      });

      it('ended date is the eighteenth day of the 31-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-03-18'),
          new Date('2026-03-31'),
        );
        expect(result).toEqual({ '2026-03-01': -400 });
      });

      it('ended date is the seventeenth day of the 31-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-03-17'),
          new Date('2026-03-31'),
        );
        expect(result).toEqual({ '2026-03-01': -400 });
      });

      it('ended date is the sixteenth day of the 31-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-03-16'),
          new Date('2026-03-31'),
        );
        expect(result).toEqual({ '2026-03-01': -500 });
      });

      it('ended date is the fifteenth day of the 31-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-03-15'),
          new Date('2026-03-31'),
        );
        expect(result).toEqual({ '2026-03-01': -500 });
      });

      it('ended date is the fourteenth day of the 31-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-03-14'),
          new Date('2026-03-31'),
        );
        expect(result).toEqual({ '2026-03-01': -500 });
      });

      it('ended date is the thirteenth day of the 31-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-03-13'),
          new Date('2026-03-31'),
        );
        expect(result).toEqual({ '2026-03-01': -600 });
      });

      it('ended date is the twelfth day of the 31-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-03-12'),
          new Date('2026-03-31'),
        );
        expect(result).toEqual({ '2026-03-01': -600 });
      });

      it('ended date is the eleventh day of the 31-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-03-11'),
          new Date('2026-03-31'),
        );
        expect(result).toEqual({ '2026-03-01': -600 });
      });

      it('ended date is the tenth day of the 31-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-03-10'),
          new Date('2026-03-31'),
        );
        expect(result).toEqual({ '2026-03-01': -700 });
      });

      it('ended date is the ninth day of the 31-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-03-09'),
          new Date('2026-03-31'),
        );
        expect(result).toEqual({ '2026-03-01': -700 });
      });

      it('ended date is the eighth day of the 31-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-03-08'),
          new Date('2026-03-31'),
        );
        expect(result).toEqual({ '2026-03-01': -700 });
      });

      it('ended date is the seventh day of the 31-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-03-07'),
          new Date('2026-03-31'),
        );
        expect(result).toEqual({ '2026-03-01': -1000 });
      });

      it('ended date is the sixth day of the 31-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-03-06'),
          new Date('2026-03-31'),
        );
        expect(result).toEqual({ '2026-03-01': -1000 });
      });

      it('ended date is the fifth day of the 31-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-03-05'),
          new Date('2026-03-31'),
        );
        expect(result).toEqual({ '2026-03-01': -1000 });
      });

      it('ended date is the fourth day of the 31-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-03-04'),
          new Date('2026-03-31'),
        );
        expect(result).toEqual({ '2026-03-01': -1000 });
      });

      it('ended date is the third day of the 31-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-03-03'),
          new Date('2026-03-31'),
        );
        expect(result).toEqual({ '2026-03-01': -1000 });
      });

      it('ended date is the second day of the 31-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-03-02'),
          new Date('2026-03-31'),
        );
        expect(result).toEqual({ '2026-03-01': -1000 });
      });

      it('ended date is the first day of the 31-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-03-01'),
          new Date('2026-03-31'),
        );
        expect(result).toEqual({ '2026-03-01': -1000 });
      });

      it('ended date is the twenty-eighth day of the previous 31-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-28'),
          new Date('2026-03-31'),
        );
        expect(result).toEqual({ '2026-02-01': -0, '2026-03-01': -1000 });
      });

      it('ended date is the twenty-seventh day of the previous 31-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-27'),
          new Date('2026-03-31'),
        );
        expect(result).toEqual({ '2026-02-01': -0, '2026-03-01': -1000 });
      });

      it('ended date is the twenty-sixth day of the previous 31-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-26'),
          new Date('2026-03-31'),
        );
        expect(result).toEqual({ '2026-02-01': -0, '2026-03-01': -1000 });
      });

      it('ended date is the twenty-fifth day of the previous 31-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-25'),
          new Date('2026-03-31'),
        );
        expect(result).toEqual({ '2026-02-01': -100, '2026-03-01': -1000 });
      });

      it('ended date is the twenty-fourth day of the previous 31-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-24'),
          new Date('2026-03-31'),
        );
        expect(result).toEqual({ '2026-02-01': -100, '2026-03-01': -1000 });
      });

      it('ended date is the twenty-third day of the previous 31-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-23'),
          new Date('2026-03-31'),
        );
        expect(result).toEqual({ '2026-02-01': -100, '2026-03-01': -1000 });
      });

      it('ended date is the twenty-second day of the previous 31-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-22'),
          new Date('2026-03-31'),
        );
        expect(result).toEqual({ '2026-02-01': -200, '2026-03-01': -1000 });
      });

      it('ended date is the twenty-first day of the previous 31-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-21'),
          new Date('2026-03-31'),
        );
        expect(result).toEqual({ '2026-02-01': -200, '2026-03-01': -1000 });
      });

      it('ended date is the twentieth day of the previous 31-day month', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2026-02-20'),
          new Date('2026-03-31'),
        );
        expect(result).toEqual({ '2026-02-01': -200, '2026-03-01': -1000 });
      });

      it('', () => {
        const result = service.calculateCancelFee(
          monthlyFee,
          new Date('2025-06-16'),
          new Date('2026-03-31'),
        );
        expect(result).toEqual({
          '2025-06-01': -400,
          '2025-07-01': -1000,
          '2025-08-01': -1000,
          '2025-09-01': -1000,
          '2025-10-01': -1000,
          '2025-11-01': -1000,
          '2025-12-01': -1000,
          '2026-01-01': -1000,
          '2026-02-01': -1000,
          '2026-03-01': -1000,
        });
      });
    });
  });

  describe('calculatePaidUntilMonth', () => {
    describe('should return the correct paid until month for a given date', () => {
      it('date is the twentieth day of the month', () => {
        const result = service.calculatePaidUntilMonth(new Date('2026-01-20'));
        expect(result).toEqual('2026-01-31');
      });

      it('date is the twenty-first day of the month', () => {
        const result = service.calculatePaidUntilMonth(new Date('2026-01-21'));
        expect(result).toEqual('2026-01-31');
      });

      it('date is the twenty-second day of the month', () => {
        const result = service.calculatePaidUntilMonth(new Date('2026-01-22'));
        expect(result).toEqual('2026-02-28');
      });

      it('date is the twenty-third day of the month', () => {
        const result = service.calculatePaidUntilMonth(new Date('2026-01-23'));
        expect(result).toEqual('2026-02-28');
      });

      it('date is the twenty-fourth day of the month in a leap year', () => {
        const result = service.calculatePaidUntilMonth(new Date('2024-01-24'));
        expect(result).toEqual('2024-02-29');
      });
    });
  });
});
