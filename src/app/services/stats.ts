import { Service, inject } from '@angular/core';
import { httpResource } from '@angular/common/http';

import { environment } from '../../environments/environment.development';
import { IApiResponse } from '../models/api-response';
import { IDashboardStats } from '../models/stats';

@Service()
export class StatsService {
  readonly apiLink = environment.apiLink;

  // one admin-only call returns every number the dashboard shows
  readonly dashboard = httpResource<IApiResponse<IDashboardStats>>(() => ({
    url: `${this.apiLink}/stats/dashboard`,
  }));
}
