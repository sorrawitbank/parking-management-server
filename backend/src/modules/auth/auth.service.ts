import { HttpException, Injectable, Logger } from '@nestjs/common';
import { AuthError } from '@supabase/supabase-js';
import { UsersService } from '../users/users.service';
import { Unauthorized, Unprocessable } from '../../common/errors';
import { EnvironmentService } from '../../common/services/environment.service';
import { SupabaseAuthService } from '../../infrastructure/supabase/auth/supabase-auth.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly environmentService: EnvironmentService,
    private readonly supabaseAuthService: SupabaseAuthService,
    private readonly usersService: UsersService,
  ) {}

  private readonly authLogger = new Logger('Auth');

  async signIn(email: string, password: string) {
    try {
      const authData = await this.supabaseAuthService.signIn(email, password);

      const user = await this.usersService.getUserById(authData.user.id);

      if (!user.canActive) {
        this.authLogger.warn(`User cannot active for email: ${email}`);

        if (authData.session) {
          await this.supabaseAuthService.signOut(authData.session.access_token);
        }

        throw Unauthorized('NOT_AUTHORIZED', 'email');
      }

      return {
        accessToken: authData.session.access_token,
        refreshToken: authData.session.refresh_token,
        expiresIn: authData.session.expires_in,
        user,
      };
    } catch (error) {
      if (error instanceof AuthError && error.code === 'invalid_credentials') {
        if (!this.environmentService.isProd) {
          this.authLogger.warn(`Invalid credentials for email: ${email}`);
        }

        throw Unauthorized('INVALID_CREDENTIALS', 'email', 'password');
      } else if (error instanceof HttpException) {
        if (error.getStatus() >= 500) {
          this.authLogger.error(error);
        } else if (!this.environmentService.isProd) {
          this.authLogger.warn(error);
        }

        throw error;
      }

      this.authLogger.error(error);
      throw error;
    }
  }

  async signOut(accessToken: string) {
    try {
      await this.supabaseAuthService.signOut(accessToken);
    } catch (error) {
      if (error instanceof AuthError) {
        if (!this.environmentService.isProd) {
          this.authLogger.warn('Invalid token');
        }

        throw Unauthorized('INVALID_TOKEN', 'token');
      } else if (error instanceof HttpException) {
        if (error.getStatus() >= 500) {
          this.authLogger.error(error);
        } else if (!this.environmentService.isProd) {
          this.authLogger.warn(error);
        }

        throw error;
      }

      this.authLogger.error(error);
      throw error;
    }
  }

  async resetPassword(email: string, oldPassword: string, newPassword: string) {
    try {
      const user = await this.usersService.getUserByEmail(email);

      if (!user.canActive) {
        this.authLogger.warn(`User cannot active for email: ${email}`);

        throw Unauthorized('NOT_AUTHORIZED', 'email');
      }

      await this.supabaseAuthService.resetPassword(
        email,
        oldPassword,
        newPassword,
      );
    } catch (error) {
      if (error instanceof AuthError) {
        if (error.code === 'invalid_credentials') {
          if (!this.environmentService.isProd) {
            this.authLogger.warn(`Invalid credentials for email: ${email}`);
          }

          throw Unauthorized('INVALID_CREDENTIALS', 'email', 'password');
        } else if (error.code === 'same_password') {
          if (!this.environmentService.isProd) {
            this.authLogger.warn('Same password');
          }

          throw Unprocessable('oldPassword', 'newPassword');
        }
      } else if (error instanceof HttpException) {
        if (error.getStatus() >= 500) {
          this.authLogger.error(error);
        } else if (!this.environmentService.isProd) {
          this.authLogger.warn(error);
        }

        throw error;
      }

      this.authLogger.error(error);
      throw error;
    }
  }
}
