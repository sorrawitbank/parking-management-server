type RentForeignKeyFields = AssignmentForeignKeyFields &
  Pick<AssignmentSlotForeignKeyFields, 'slotId'>;

interface EditParams {
  user: AuthenticatedUser;
}

interface RentParams extends RentForeignKeyFields {
  monthlyFee: number;
  assignedDate: Date;
  paymentMethod: import('../../../../common/enums/payment-method.enum').PaymentMethod;
  actuallyPay: number;
  user: AuthenticatedUser;
}

interface PayParams {
  months: number;
  paymentMethod: import('../../../../common/enums/payment-method.enum').PaymentMethod;
  user: AuthenticatedUser;
}

interface MoveParams {
  slotId: string;
  user: AuthenticatedUser;
}

interface CancelParams {
  paymentMethod: import('../../../../common/enums/payment-method.enum').PaymentMethod;
  actuallyPay: number;
  user: AuthenticatedUser;
}
