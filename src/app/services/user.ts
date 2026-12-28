import { Service, effect, inject, signal } from '@angular/core';
import { HttpClient, httpResource } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

import { environment } from '../../environments/environment.development';
import { IApiResponse } from '../models/api-response';
import { IAdminUser, IUsersApiResponse } from '../models/user';

@Service()
export class UserService {
  private readonly http = inject(HttpClient);
  private readonly apiLink = environment.apiLink;

  readonly search = signal<string>('');
  readonly role = signal<string>('');
  readonly page = signal<number>(1);
  readonly limit = signal<number>(10);

  private readonly searchDebounced = signal<string>('');
  readonly debouncedSearch = this.searchDebounced.asReadonly();

  constructor() {
    effect((onCleanup) => {
      const value = this.search();
      const timer = setTimeout(() => this.searchDebounced.set(value.trim()), 400);
      onCleanup(() => clearTimeout(timer));
    });
  }

  // one page of users, filtered and searched on the server
  readonly users = httpResource<IUsersApiResponse>(() => ({
    url: `${this.apiLink}/users`,
    params: {
      ...(this.debouncedSearch() ? { search: this.debouncedSearch() } : {}),
      ...(this.role() ? { role: this.role() } : {}),
      limit: this.limit(),
      page: this.page(),
    },
  }));

  setSearch(value: string) {
    this.page.set(1);
    this.search.set(value);
  }

  setRole(value: string) {
    this.page.set(1);
    this.role.set(value);
  }

  async updateRole(id: string, role: 'user' | 'admin') {
    const result = await firstValueFrom(
      this.http.patch<IApiResponse<IAdminUser>>(`${this.apiLink}/users/${id}/role`, { role }),
    );
    this.users.reload();
    return result;
  }

  async deleteUser(id: string) {
    const result = await firstValueFrom(
      this.http.delete<IApiResponse<IAdminUser>>(`${this.apiLink}/users/${id}`),
    );
    this.users.reload();
    return result;
  }
}
