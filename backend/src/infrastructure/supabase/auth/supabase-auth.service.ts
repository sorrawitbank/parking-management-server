import { Injectable } from '@nestjs/common';
import { AuthError } from '@supabase/supabase-js';
import { SupabaseService } from '../supabase.service';

@Injectable()
export class SupabaseAuthService {
  constructor(private readonly supabaseService: SupabaseService) {}

  async signIn(email: string, password: string) {
    const supabase = this.supabaseService.createAuthClient();

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      throw error;
    }

    return data;
  }

  async signOut(accessToken: string) {
    await this.revokeSession(accessToken);
  }

  async getUser(accessToken: string) {
    const supabase = this.supabaseService.createAuthClient();

    const { data, error } = await supabase.auth.getUser(accessToken);

    if (error) {
      throw error;
    }

    return data.user;
  }

  async resetPassword(email: string, oldPassword: string, newPassword: string) {
    const supabase = this.supabaseService.createAuthClient();

    const { data, error: signInError } = await supabase.auth.signInWithPassword(
      {
        email,
        password: oldPassword,
      },
    );

    if (signInError) {
      throw signInError;
    }

    const accessToken = data.session?.access_token;

    try {
      const { error: updateError } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (updateError) {
        throw updateError;
      }
    } catch (error) {
      if (accessToken) {
        await this.revokeSession(accessToken).catch(() => undefined);
      }

      throw error;
    }

    if (accessToken) {
      await this.revokeSession(accessToken);
    }
  }

  private async revokeSession(accessToken: string) {
    const supabase = this.supabaseService.createAuthClient();

    const { error } = await supabase.auth.admin.signOut(accessToken, 'local');

    if (error && !this.isAlreadySignedOut(error)) {
      throw error;
    }
  }

  private isAlreadySignedOut(error: AuthError) {
    return error.status === 401 || error.status === 403 || error.status === 404;
  }
}
