interface AuthenticatedUser {
  userId: string;
  email: string;
  firstName: string;
  lastName: string;
  nickName: string;
  role: import('../../../common/enums/user-role.enum').UserRole;
}
