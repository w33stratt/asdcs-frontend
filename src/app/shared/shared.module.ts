import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HeroIconModule } from 'ng-heroicon';
import { RatingModule } from 'ng-starrating';
import { UserSoeService } from '../core/services/user.soe.service';
import { MainComponent } from './layout/main/main.component';
import { SidebarComponent } from './layout/sidebar/sidebar.component';
import { TitleCasePipe } from './pipes/title-case.pipe';
import { TransformAcronymPipe } from './pipes/transform-acronym.pipe';
import { ButtonComponent } from './components/button/button.component';
import { FeedbackFloatingButtonComponent } from './components/feedback-floating-button/feedback-floating-button.component';
import { FeedbackFloatingButtonService } from './components/feedback-floating-button/feedback-floating-button.service';
import { HeaderbarComponent } from './components/headerbar/headerbar.component';
import { LoadingComponent } from './components/loading/loading.component';
import { ModalComponent } from './components/modal/modal.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { FeedbackComponent } from './components/headerbar/components/feedback/feedback.component';
import { TooltipComponent } from './components/tooltip/tooltip.component';
import { FilterComponent } from './components/filter/filter.component';
import { ACRegService } from '../core/services/master-data/ac-reg.service';
import { ACTypeService } from '../core/services/master-data/ac-type.service';
import { CategoryService } from '../core/services/master-data/category.service';
import { CustomerService } from '../core/services/master-data/customer.service';
import { OptionService } from '../core/services/master-data/option.service';
import { PriorityService } from '../core/services/master-data/priority.service';
import { ReasonService } from '../core/services/master-data/reason.service';
import { StatusService } from '../core/services/master-data/status.service';
import { NoticeStatusService } from '../core/services/master-data/notice-status.service';
import { RemoveSpecialCharacterPipe } from './pipes/remove-special-character.pipe';
import { UploadFileService } from '../core/services/upload-file.service';
import { NgSelectModule } from '@ng-select/ng-select';
import { NextUnitService } from '../core/services/master-data/next-unit.service';
import { DateFormattedCardPipe } from './pipes/date-formatted-card.pipe';
import { SearchAdvanceResultComponent } from './components/search-advance/search-advance-result/search-advance-result.component';
import { SearchAttributeNamePipe } from './pipes/search-attribute-name.pipe';
import { SearchAdvanceModalComponent } from './components/search-advance/search-advance-modal/search-advance-modal.component';
import { AddFollowOnModalComponent } from './components/add-follow-on-modal/add-follow-on-modal.component';

@NgModule({
  declarations: [
    MainComponent,
    SidebarComponent,
    TitleCasePipe,
    TransformAcronymPipe,
    HeaderbarComponent,
    ButtonComponent,
    LoadingComponent,
    ModalComponent,
    FeedbackFloatingButtonComponent,
    FeedbackComponent,
    TooltipComponent,
    FilterComponent,
    RemoveSpecialCharacterPipe,
    DateFormattedCardPipe,
    SearchAdvanceResultComponent,
    SearchAttributeNamePipe,
    SearchAdvanceModalComponent,
    AddFollowOnModalComponent,
  ],
  imports: [
    RouterModule,
    CommonModule,
    HeroIconModule,
    FormsModule,
    ReactiveFormsModule,
    FontAwesomeModule,
    RatingModule,
    NgSelectModule,
  ],
  exports: [
    MainComponent,
    HeaderbarComponent,
    ModalComponent,
    ButtonComponent,
    FeedbackFloatingButtonComponent,
    FontAwesomeModule,
    FeedbackComponent,
    TooltipComponent,
    FilterComponent,
    RemoveSpecialCharacterPipe,
    DateFormattedCardPipe,
    SearchAdvanceResultComponent,
    SearchAdvanceModalComponent,
    AddFollowOnModalComponent,
    TitleCasePipe,
  ],
  providers: [
    UserSoeService,
    FeedbackFloatingButtonService,
    ACRegService,
    ACTypeService,
    CategoryService,
    CustomerService,
    OptionService,
    PriorityService,
    ReasonService,
    StatusService,
    NoticeStatusService,
    NextUnitService,
    UploadFileService,
  ],
})
export class SharedModule {}
