// guidance-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GuidanceComponent } from './guidance.component';
import { UserGuidanceComponent } from './guidance-user/user-guidance.component';
import { AdminGuidanceComponent } from './guidance-admin/admin-guidance.component';
import { CreateGuidanceComponent } from './guidance-admin/sub-pages/create-guidance/create-guidance.component';
import { DetailGuidanceComponent } from './guidance-admin/sub-pages/detail-guidance/detail-guidance.component';

const routes: Routes = [
  {
    path: '',
    component: UserGuidanceComponent,
    data: {
      role: 'USER',
    },
  },
  {
    path: 'overview',
    component: UserGuidanceComponent,
    data: {
      role: 'ADMIN',
    },
  },
  {
    path: 'manage',
    component: AdminGuidanceComponent,
  },
  {
    path: 'create',
    component: CreateGuidanceComponent,
    data: {
      breadcrumb: {
        label: 'Create Guidance',
      },
    },
  },
  {
    path: 'detail/:uniqueId',
    component: DetailGuidanceComponent,
    data: {
      breadcrumb: {
        label: 'Detail Guidance',
      },
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class GuidanceRoutingModule {}
