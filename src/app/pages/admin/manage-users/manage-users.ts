import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgbActiveModal, NgbModal, NgbPagination } from '@ng-bootstrap/ng-bootstrap';

import { UserService } from '../../../services/user';
import { IAdminUser } from '../../../models/user';

@Component({
  selector: 'app-confirm-dialog',
  template: `
    <div class="confirm-box">
      <h2 class="confirm-title">{{ title }}</h2>
      <p class="confirm-text">{{ message }}</p>
      <div class="confirm-actions">
        <button type="button" class="btn-ghost" (click)="activeModal.close(false)">Cancel</button>
        <button type="button" class="btn-danger" (click)="activeModal.close(true)">{{ confirmLabel }}</button>
      </div>
    </div>
  `,
  styles: `
    .confirm-box { padding: 1.25rem 1.35rem; color: #2b2333; }
    .confirm-title { font-size: 1.05rem; font-weight: 700; margin: 0 0 0.4rem; }
    .confirm-text { font-size: 0.9rem; color: #6c6577; margin: 0 0 1.1rem; }
    .confirm-actions { display: flex; justify-content: flex-end; gap: 0.6rem; }
    .btn-ghost {
      border: 1px solid #ded7e4; background: #fff; color: #2b2333;
      border-radius: 0.55rem; padding: 0.4rem 0.9rem; font-size: 0.85rem; font-weight: 600;
    }
    .btn-danger {
      border: 1px solid #c8293a; background: #c8293a; color: #fff;
      border-radius: 0.55rem; padding: 0.4rem 0.9rem; font-size: 0.85rem; font-weight: 600;
    }
    .btn-danger:hover { background: #a91f2e; }
  `,
})
export class ConfirmDialog {
  readonly activeModal = inject(NgbActiveModal);
  title = 'Are you sure?';
  message = '';
  confirmLabel = 'Confirm';
}

@Component({
  imports: [DatePipe, FormsModule, NgbPagination],
  selector: 'app-manage-users',
  styleUrl: './manage-users.css',
  templateUrl: './manage-users.html',
})
export class ManageUsers {
  readonly userService = inject(UserService);
  private readonly modalService = inject(NgbModal);

  readonly errorMessage = signal<string>('');

  onSearch(value: string) {
    this.userService.setSearch(value);
  }

  onRole(value: string) {
    this.userService.setRole(value);
  }

  async changeRole(user: IAdminUser) {
    const nextRole: 'user' | 'admin' = user.role === 'admin' ? 'user' : 'admin';
    const confirmed = await this.confirm({
      title: nextRole === 'admin' ? 'Make this user an admin?' : 'Remove admin access?',
      message:
        nextRole === 'admin'
          ? `${user.name} will be able to manage products, users and the whole dashboard.`
          : `${user.name} will lose access to the admin area.`,
      confirmLabel: nextRole === 'admin' ? 'Make admin' : 'Remove admin',
    });
    if (!confirmed) return;

    try {
      this.errorMessage.set('');
      await this.userService.updateRole(user._id, nextRole);
    } catch (error: any) {
      this.errorMessage.set(error?.error?.message || 'Could not change the role.');
    }
  }

  async deleteUser(user: IAdminUser) {
    const confirmed = await this.confirm({
      title: `Delete ${user.name}?`,
      message: `This removes ${user.email} from the store for good. This cannot be undone.`,
      confirmLabel: 'Delete user',
    });
    if (!confirmed) return;

    try {
      this.errorMessage.set('');
      await this.userService.deleteUser(user._id);
      if (this.userService.users.value()?.data?.length === 1 && this.userService.page() > 1) {
        this.userService.page.set(this.userService.page() - 1);
      }
    } catch (error: any) {
      this.errorMessage.set(error?.error?.message || 'Could not delete this user.');
    }
  }

  initials(name: string): string {
    return (name || '?')
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word.charAt(0).toUpperCase())
      .join('');
  }

  private confirm(data: { title: string; message: string; confirmLabel: string }): Promise<boolean> {
    const modal = this.modalService.open(ConfirmDialog, { centered: true, size: 'sm' });
    const instance = modal.componentInstance as ConfirmDialog;
    instance.title = data.title;
    instance.message = data.message;
    instance.confirmLabel = data.confirmLabel;
    return modal.result.catch(() => false);
  }
}
