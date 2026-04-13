import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';

const routes: Routes = [
  {
    path: '',
    redirectTo: '/hil',
    pathMatch: 'full',
  },
  {
    path: 'hil',
    canActivate: [AuthGuard],
    data: { title: 'HIL' },
    loadChildren: () =>
      import('./pages/hil/home.module').then((m) => m.HomeModule),
  },
  {
    path: 'asdcs',
    canActivate: [AuthGuard],
    data: { title: 'ASDCS' },
    loadChildren: () =>
      import('./pages/asdcs/asdcs.module').then((m) => m.AsdcsModule),
  },
  {
    path: 'guidance-application',
    canActivate: [AuthGuard],
    data: { title: 'Guidance Application' },
    loadChildren: () =>
      import('./pages/guidance/guidance.module').then((m) => m.GuidanceModule),
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
