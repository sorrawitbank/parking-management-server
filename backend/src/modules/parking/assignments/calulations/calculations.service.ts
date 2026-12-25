import { Inject, Injectable, Logger } from '@nestjs/common';
import { addMonths, endOfMonth, format } from 'date-fns';
import { CANCEL_CONFIG, RENT_CONFIG } from '../../../../common/configs';
import { Unprocessable } from '../../../../common/errors';
import { EnvironmentService } from '../../../../common/services/environment.service';
import { toStartOfDayUtc } from '../../../../common/utils';
import { DATABASE_CONNECTION } from '../../../../database/database.constants';
import { parkingAssignments } from '../../../../database/database.schemas';

@Injectable()
export class CalculationsService {
  constructor(
    @Inject(DATABASE_CONNECTION) private readonly db: Database,
    private readonly environmentService: EnvironmentService,
  ) {}

  private readonly optionLogger = new Logger('Option');

  calculateFee(
    monthlyFee: number,
    assignedDate: Date,
    rentCalculationOptions: RentCalculationOptions = {},
  ): Record<string, number> {
    const { actuallyPay } = rentCalculationOptions;

    const fee: Record<string, number> = {};

    fee[`${format(assignedDate, 'yyyy-MM')}-01`] =
      assignedDate.getDate() < RENT_CONFIG.DATE_NOT_HAVE_TO_PAY_THIS_MONTH
        ? (monthlyFee / 10) * Math.ceil((31 - assignedDate.getDate()) / 3)
        : 0;

    if (assignedDate.getDate() >= RENT_CONFIG.DATE_MUST_TO_PAY_NEXT_MONTH) {
      fee[`${format(addMonths(assignedDate, 1), 'yyyy-MM')}-01`] = monthlyFee;
    }

    const totalFee = Object.values(fee).reduce((prev, curr) => prev + curr, 0);

    if (actuallyPay !== undefined) {
      if (actuallyPay < 0) {
        throw Unprocessable('actuallyPay');
      }

      let diff = actuallyPay - totalFee;

      if (diff > 0) {
        for (const key of Object.keys(fee).toReversed()) {
          if (fee[key] === monthlyFee) {
            continue;
          }

          const adjustedFee = Math.min(monthlyFee - fee[key], Math.abs(diff));

          fee[key] += adjustedFee;
          diff -= adjustedFee;

          if (diff === 0) {
            break;
          }
        }
      } else if (diff < 0) {
        for (const key of Object.keys(fee)) {
          if (fee[key] === 0) {
            continue;
          }

          const adjustedFee = Math.min(fee[key], Math.abs(diff));

          fee[key] -= adjustedFee;
          diff += adjustedFee;

          if (diff === 0) {
            break;
          }
        }
      }

      if (diff !== 0) {
        throw Unprocessable('actuallyPay');
      }
    }

    return fee;
  }

  async calculateCancelFee(
    monthlyFee: number,
    endedDate: Date,
    paidUntilMonth: Date,
    cancelCalculationOptions: CancelCalculationOptions = {},
  ): Promise<Record<string, number>> {
    const { actuallyPay, assignmentId } = cancelCalculationOptions;

    const cancelFee: Record<string, number> = {};

    let assignment:
      | Pick<
          typeof parkingAssignments.$inferSelect,
          'assignmentId' | 'paidUntilMonth' | 'monthlyFee'
        >
      | undefined;
    let actualPayments: Record<string, Record<number, number>> | undefined;

    if (assignmentId != null) {
      const assignmentSlot =
        await this.db.query.parkingAssignmentSlots.findFirst({
          columns: {
            assignmentSlotId: true,
            assignedDate: true,
          },
          where: {
            assignmentId: { eq: assignmentId },
          },
          orderBy: {
            endedDate: 'asc',
          },
        });

      if (
        assignmentSlot != null &&
        endedDate <= toStartOfDayUtc(endOfMonth(assignmentSlot.assignedDate))
      ) {
        throw Unprocessable('endedDate');
      }

      assignment = await this.db.query.parkingAssignments.findFirst({
        columns: {
          assignmentId: true,
          paidUntilMonth: true,
          monthlyFee: true,
        },
        where: {
          assignmentId: { eq: assignmentId },
        },
      });

      if (!this.environmentService.isProd && assignment == null) {
        this.optionLogger.warn('Assignment not found');
      }

      const logEntries = await this.db.query.parkingLogEntries.findMany({
        columns: {
          logEntryId: true,
          accountingMonth: true,
          amount: true,
        },
        where: {
          assignment: {
            assignmentId: { eq: assignmentId },
          },
        },
      });

      actualPayments = logEntries.reduce(
        (prev, curr) => {
          prev[curr.accountingMonth] = {
            ...prev[curr.accountingMonth],
            [curr.logEntryId]: curr.amount,
          };

          return prev;
        },
        {} as Record<string, Record<number, number>>,
      );
    }

    const trueMonthlyFee =
      assignment != null ? assignment.monthlyFee : monthlyFee;
    const truePaidUntilMonth =
      assignment != null ? new Date(assignment.paidUntilMonth) : paidUntilMonth;

    if (!this.environmentService.isProd && assignment != null) {
      this.optionLogger.warn(
        'Assignment found. monthlyFee and paidUntilMonth from assignment will be used instead of the ones provided',
      );
    }

    if (endedDate > truePaidUntilMonth) {
      for (
        let i = 1;
        i <
        12 * (endedDate.getFullYear() - truePaidUntilMonth.getFullYear()) +
          endedDate.getMonth() -
          truePaidUntilMonth.getMonth();
        i++
      ) {
        cancelFee[`${format(addMonths(truePaidUntilMonth, i), 'yyyy-MM')}-01`] =
          trueMonthlyFee;
      }

      cancelFee[`${format(endedDate, 'yyyy-MM')}-01`] =
        endedDate.getDate() >= CANCEL_CONFIG.DATE_MUST_TO_PAY_THIS_MONTH
          ? (trueMonthlyFee / 10) * Math.floor(endedDate.getDate() / 3)
          : 0;
    } else {
      const dateKey = `${format(endedDate, 'yyyy-MM')}-01`;
      const trueFee =
        actualPayments !== undefined && actualPayments[dateKey] !== undefined
          ? -Object.values(actualPayments[dateKey]).reduce(
              (prev, curr) => prev + curr,
              0,
            )
          : -trueMonthlyFee;

      cancelFee[dateKey] =
        endedDate.getDate() >= CANCEL_CONFIG.DATE_NOT_HAVE_TO_RETURN_FULL_REFUND
          ? (trueFee / 10) *
            Math.floor(
              (endOfMonth(endedDate).getDate() - endedDate.getDate()) / 3,
            )
          : trueFee;

      for (
        let i =
          12 * (truePaidUntilMonth.getFullYear() - endedDate.getFullYear()) +
          truePaidUntilMonth.getMonth() -
          endedDate.getMonth() -
          1;
        i >= 0;
        i--
      ) {
        const dateKey = `${format(addMonths(truePaidUntilMonth, -i), 'yyyy-MM')}-01`;

        cancelFee[dateKey] =
          actualPayments !== undefined && actualPayments[dateKey] !== undefined
            ? -Object.values(actualPayments[dateKey]).reduce(
                (prev, curr) => prev + curr,
                0,
              )
            : -trueMonthlyFee;
      }
    }

    const totalCancelFee = Object.values(cancelFee).reduce(
      (prev, curr) => prev + curr,
      0,
    );

    if (actuallyPay !== undefined) {
      if (
        (endedDate <= truePaidUntilMonth || actuallyPay < 0) &&
        (endedDate > truePaidUntilMonth || actuallyPay > 0)
      ) {
        throw Unprocessable('actuallyPay');
      }

      let diff = actuallyPay - totalCancelFee;

      if (endedDate > truePaidUntilMonth) {
        if (diff > 0) {
          for (const key of Object.keys(cancelFee)) {
            if (cancelFee[key] === trueMonthlyFee) {
              continue;
            }

            const adjustedFee = Math.min(
              trueMonthlyFee - cancelFee[key],
              Math.abs(diff),
            );

            cancelFee[key] += adjustedFee;
            diff -= adjustedFee;

            if (diff === 0) {
              break;
            }
          }
        } else if (diff < 0) {
          for (const key of Object.keys(cancelFee).toReversed()) {
            if (cancelFee[key] === 0) {
              continue;
            }

            const adjustedFee = Math.min(cancelFee[key], Math.abs(diff));

            cancelFee[key] -= adjustedFee;
            diff += adjustedFee;

            if (diff === 0) {
              break;
            }
          }
        }
      } else {
        if (diff > 0) {
          for (const key of Object.keys(cancelFee)) {
            if (cancelFee[key] === 0) {
              continue;
            }

            const adjustedFee = Math.min(
              Math.abs(cancelFee[key]),
              Math.abs(diff),
            );

            cancelFee[key] += adjustedFee;
            diff -= adjustedFee;

            if (diff === 0) {
              break;
            }
          }
        } else if (diff < 0) {
          for (const key of Object.keys(cancelFee).toReversed()) {
            const trueFee =
              actualPayments !== undefined && actualPayments[key] !== undefined
                ? -Object.values(actualPayments[key]).reduce(
                    (prev, curr) => prev + curr,
                    0,
                  )
                : -trueMonthlyFee;

            if (cancelFee[key] === trueFee) {
              continue;
            }

            const adjustedFee = Math.min(
              Math.abs(trueFee) - Math.abs(cancelFee[key]),
              Math.abs(diff),
            );

            cancelFee[key] -= adjustedFee;
            diff += adjustedFee;
          }
        }
      }

      if (diff !== 0) {
        throw Unprocessable('actuallyPay');
      }
    }

    return cancelFee;
  }

  calculatePaidUntilMonth(assignedDate: Date) {
    const paidUntilMonth = endOfMonth(
      addMonths(
        assignedDate,
        assignedDate.getDate() >= RENT_CONFIG.DATE_MUST_TO_PAY_NEXT_MONTH
          ? 1
          : 0,
      ),
    );

    return paidUntilMonth.toISOString().slice(0, 10);
  }
}
