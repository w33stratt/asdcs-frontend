import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GuidanceService } from './guidance.service';
import { GuidanceRoutingModule } from './guidance-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { GuidanceComponent } from './guidance.component';
import { UserGuidanceComponent } from './guidance-user/user-guidance.component';
import { AdminGuidanceComponent } from './guidance-admin/admin-guidance.component';
import { CardComponent } from './components/card/card.component';
import { HeroIconModule, allIcons } from 'ng-heroicon';
import { CreateGuidanceComponent } from './guidance-admin/sub-pages/create-guidance/create-guidance.component';
import { InputGuidanceComponent } from './components/input-guidance/input-guidance.component';
import { InputTextComponent } from './components/input-text/input-text.component';
import { ToastrModule } from 'ngx-toastr';
import { DetailGuidanceComponent } from './guidance-admin/sub-pages/detail-guidance/detail-guidance.component';
import { SearchComponent } from './components/search/search.component';
import { EditorCustomComponent } from './components/editor-custom/editor-custom.component';
import { PaginationComponent } from './components/pagination/pagination.component';
import { NgSelectModule } from '@ng-select/ng-select';

@NgModule({
  declarations: [
    GuidanceComponent,
    UserGuidanceComponent,
    AdminGuidanceComponent,
    CardComponent,
    CreateGuidanceComponent,
    InputGuidanceComponent,
    InputTextComponent,
    DetailGuidanceComponent,
    SearchComponent,
    EditorCustomComponent,
    PaginationComponent,
  ],
  imports: [
    CommonModule,
    GuidanceRoutingModule,
    SharedModule,
    FormsModule,
    ReactiveFormsModule,
    NgSelectModule,
    ToastrModule.forRoot({
      timeOut: 1000,
      progressBar: true,
      progressAnimation: 'increasing',
    }),
    HeroIconModule.forRoot(
      { ...allIcons },
      {
        defaultHostDisplay: 'inlineBlock', // default 'none'
        attachDefaultDimensionsIfNoneFound: true, //
      }
    ),
  ],
  providers: [GuidanceService],
})
export class GuidanceModule {}
