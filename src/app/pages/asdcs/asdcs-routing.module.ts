// asdcs-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AsdcsComponent } from './asdcs.component';

const routes: Routes = [
  {
    path: '',
    component: AsdcsComponent, // Tambahkan komponen ke rute ini
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AsdcsRoutingModule {}
