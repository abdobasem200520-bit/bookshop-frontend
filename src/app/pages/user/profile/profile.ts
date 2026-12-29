import { Component, OnInit, inject, signal } from '@angular/core';

import { AuthService } from '../../../services/auth';
import { IUser } from '../../../models/user';

@Component({
  imports: [],
  selector: 'app-profile',
  styleUrl: './profile.css',
  templateUrl: './profile.html',
})
export class Profile implements OnInit {
  private readonly authService = inject(AuthService);
  readonly user = signal<IUser | undefined>(undefined);

  async ngOnInit() {
    const response = await this.authService.getProfile();
    this.user.set(response.data);
  }
}
