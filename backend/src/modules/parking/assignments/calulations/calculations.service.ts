import { Injectable } from '@nestjs/common';
import { addMonths, endOfMonth, format } from 'date-fns';
import { CANCEL_CONFIG, RENT_CONFIG } from '../../../../common/configs';

@Injectable()
export class CalculationsService {
  calculateFee(monthlyFee: number, assignedDate: Date) {
    const fee: Record<string, number> = {};

    fee[`${format(assignedDate, 'yyyy-MM')}-01`] =
      assignedDate.getDate() < RENT_CONFIG.DATE_NOT_HAVE_TO_PAY_THIS_MONTH
        ? (monthlyFee / 10) * Math.ceil((31 - assignedDate.getDate()) / 3)
        : 0;

    if (assignedDate.getDate() >= RENT_CONFIG.DATE_MUST_TO_PAY_NEXT_MONTH) {
      fee[`${format(addMonths(assignedDate, 1), 'yyyy-MM')}-01`] = monthlyFee;
    }

    return fee;
  }

  calculateCancelFee(
    monthlyFee: number,
    endedDate: Date,
    paidUntilMonth: Date,
  ) {
    const cancelFee: Record<string, number> = {};

    if (endedDate > paidUntilMonth) {
      cancelFee[`${format(endedDate, 'yyyy-MM')}-01`] =
        endedDate.getDate() >= CANCEL_CONFIG.DATE_MUST_TO_PAY_THIS_MONTH
          ? (monthlyFee / 10) * Math.floor(endedDate.getDate() / 3)
          : 0;

      for (
        let i = 1;
        i <
        12 * (endedDate.getFullYear() - paidUntilMonth.getFullYear()) +
          endedDate.getMonth() -
          paidUntilMonth.getMonth();
        i++
      ) {
        cancelFee[`${format(addMonths(paidUntilMonth, i), 'yyyy-MM')}-01`] =
          monthlyFee;
      }
    } else {
      cancelFee[`${format(endedDate, 'yyyy-MM')}-01`] =
        endedDate.getDate() >= CANCEL_CONFIG.DATE_NOT_HAVE_TO_RETURN_FULL_REFUND
          ? (-monthlyFee / 10) *
            Math.floor(
              (endOfMonth(endedDate).getDate() - endedDate.getDate()) / 3,
            )
          : -monthlyFee;

      for (
        let i = 0;
        i <
        12 * (paidUntilMonth.getFullYear() - endedDate.getFullYear()) +
          paidUntilMonth.getMonth() -
          endedDate.getMonth();
        i++
      ) {
        cancelFee[`${format(addMonths(paidUntilMonth, -i), 'yyyy-MM')}-01`] =
          -monthlyFee;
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
