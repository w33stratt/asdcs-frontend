import { CommonModule, DatePipe } from '@angular/common';
import { NgModule } from '@angular/core';
import { LetModule, PushModule } from '@ngrx/component';
import { AuthService } from 'src/app/core/services/auth.service';
import { UserSoeService } from 'src/app/core/services/user.soe.service';
import { SharedModule } from 'src/app/shared/shared.module';
import { HomeRoutingModule } from './home-routing.module';
import { HomeComponent } from './home.component';
import { HilService } from './home.service';
import { CardComponent } from './sub-pages/card/card.component';
import { DashboardComponent } from './sub-pages/dashboard/dashboard.component';
import { CardviewComponent } from './sub-pages/card/components/cardview/cardview.component';
import { ModalChangeOptionComponent } from './sub-pages/card/components/modal-change-option/modal-change-option.component';
import { NgApexchartsModule } from 'ng-apexcharts';
import { ChartHorizontalComponent } from './sub-pages/dashboard/components/chartHorizontal/chartHorizontal.component';
import { ChartVerticalComponent } from './sub-pages/dashboard/components/chartVertical/chartVertical.component';
import { ChartHorizontal2Component } from './sub-pages/dashboard/components/chartHorizontal2/chartHorizontal2.component';
import { HilFeature } from './states/dashboard.feature';
import { StoreModule } from '@ngrx/store';
import { DetailCardHilComponent } from './sub-pages/card/components/detail-card-hil/detail-card-hil.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { PrintService } from './sub-pages/card/components/detail-card-hil/print/print.service';

@NgModule({
  declarations: [
    HomeComponent,
    CardComponent,
    DashboardComponent,
    CardviewComponent,
    ModalChangeOptionComponent,
    ChartHorizontalComponent,
    ChartVerticalComponent,
    ChartHorizontal2Component,
    DetailCardHilComponent,
  ],
  imports: [
    LetModule,
    PushModule,
    CommonModule,
    HomeRoutingModule,
    SharedModule,
    NgApexchartsModule,
    FormsModule,
    ReactiveFormsModule,
    NgSelectModule,
    StoreModule.forFeature(HilFeature),
  ],
  providers: [HilService, UserSoeService, AuthService, PrintService, DatePipe],
})
export class HomeModule {}
