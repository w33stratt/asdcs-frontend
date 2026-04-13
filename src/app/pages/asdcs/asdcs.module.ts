import { NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { AsdcsComponent } from './asdcs.component';
import { AsdcsRoutingModule } from './asdcs-routing.module';
import { SharedModule } from '../../shared/shared.module';
import { AsdcsService } from './asdcs.service';
import { CardviewComponent } from './components/cardview/cardview.component';
import { DetailCardComponent } from './components/detail-card/detail-card.component';
import { StoreModule } from '@ngrx/store';
import { AsdcsFeature } from './states/dashboard.feature';
import { NgSelectModule } from '@ng-select/ng-select';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PrintService } from './components/detail-card/print/print.service';

@NgModule({
  imports: [
    CommonModule,
    AsdcsRoutingModule,
    SharedModule,
    FormsModule,
    ReactiveFormsModule,
    NgSelectModule,
    StoreModule.forFeature(AsdcsFeature),
  ],
  declarations: [AsdcsComponent, CardviewComponent, DetailCardComponent],
  providers: [AsdcsService, PrintService, DatePipe],
})
export class AsdcsModule {}
