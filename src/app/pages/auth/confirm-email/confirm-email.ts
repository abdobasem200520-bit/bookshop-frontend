import { Component, inject, signal } from '@angular/core';
import { FormField, form, minLength, required } from '@angular/forms/signals';
import { Router } from '@angular/router';
import { toast } from 'ngx-sonner';

import { AuthService } from '../../../services/auth';
import { IUser } from '../../../models/user';

type ConfirmEmailModel = Pick<IUser, 'confirmOTP'>;

@Component({
  imports: [FormField],
  selector: 'app-confirm-email',
  styleUrl: './confirm-email.css',
  templateUrl: './confirm-email.html',
})
export class ConfirmEmail {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  readonly confirmEmailModel = signal<ConfirmEmailModel>({ confirmOTP: '' });

  readonly confirmEmailForm = form(this.confirmEmailModel, (schema) => {
    required(schema.confirmOTP, { message: 'Confirm OTP is required' });
    minLength(schema.confirmOTP, 6, { message: 'Confirm OTP must be 6 characters' });
  });

  showError(field: any) {
    return field().errors().length > 0 && (field().touched() || field().dirty());
  }

  readonly resending = signal(false);

  async resendCode() {
    const email = sessionStorage.getItem('email') ?? '';
    if (!email) {
      toast.error('Go back to sign up again, the email is missing');
      return;
    }
    this.resending.set(true);
    try {
      await this.authService.resendOtp({ email } as Pick<IUser, 'email'>);
      toast.success('A new code was sent to your email');
    } catch (error: any) {
      toast.error(error?.error?.message ?? 'Cannot send a new code');
    } finally {
      this.resending.set(false);
    }
  }

  async onSubmit(event: Event) {
    event.preventDefault();

    const formState = this.confirmEmailForm();
    formState.markAsTouched();

    if (formState.invalid()) {
      return;
    }

    const email = sessionStorage.getItem('email') ?? '';

    try {
      await this.authService.confirmEmail({
        email,
        confirmOTP: formState.value().confirmOTP,
      });
      toast.success('Email confirmed successfully, please login');
      this.router.navigateByUrl('/auth/login');
    } catch (error: any) {
      toast.error(error?.error?.message ?? 'Cannot confirm this email');
    }
  }
}
