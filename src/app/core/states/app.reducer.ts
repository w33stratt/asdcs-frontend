import { createReducer, on } from '@ngrx/store';
import { ACRegDTO } from '../dtos/master-data/ac-reg.dto';
import { ACTypeDTO } from '../dtos/master-data/ac-type.dto';
import { CategoryDTO } from '../dtos/master-data/category.dto';
import { CustomerDTO } from '../dtos/master-data/customer.dto';
import { NoticeStatusDTO } from '../dtos/master-data/notice-status.dto';
import { OptionDTO } from '../dtos/master-data/option.dto';
import { PriorityDTO } from '../dtos/master-data/priority.dto';
import { ReasonDTO } from '../dtos/master-data/reason.dto';
import { StatusDTO } from '../dtos/master-data/status.dto';
import * as AppAction from './app.action';
import { NextUnitDTO } from '../dtos/master-data/next-unit-dto';
import { onLoadMasterNextUnits } from './app.action';

export interface AppReducerState {
  nextUnits: NextUnitDTO[];
  statuses: StatusDTO[];
  customers: CustomerDTO[];
  priorities: PriorityDTO[];
  acTypes: ACTypeDTO[];
  acRegs: ACRegDTO[];
  categories: CategoryDTO[];
  options: OptionDTO[];
  reasons: ReasonDTO[];
  noticeStatuses: NoticeStatusDTO[];
  selectedAcTypes: ACTypeDTO[];
  selectedAcRegs: ACRegDTO[];
}

const initialState: AppReducerState = {
  nextUnits: [],
  statuses: [],
  customers: [],
  priorities: [],
  acTypes: [],
  acRegs: [],
  categories: [],
  options: [],
  reasons: [],
  noticeStatuses: [],
  selectedAcTypes: [],
  selectedAcRegs: [],
};

export const appReducer = createReducer(
  initialState,
  on(AppAction.onResetAppStates, () => initialState),

  //#region  //*=========== Master Data =====================
  //Status
  on(AppAction.onClearMasterStatuses, (state: AppReducerState) => ({
    ...state,
    statuses: [],
  })),
  on(AppAction.onLoadMasterStatuses, (state: AppReducerState, data) => ({
    ...state,
    statuses: data.statuses,
  })),

  //Customer
  on(AppAction.onClearMasterCustomers, (state: AppReducerState) => ({
    ...state,
    customers: [],
  })),
  on(AppAction.onLoadMasterCustomers, (state: AppReducerState, data) => ({
    ...state,
    customers: data.customers,
  })),

  //Priority
  on(AppAction.onClearMasterPriorities, (state: AppReducerState) => ({
    ...state,
    priorities: [],
  })),
  on(AppAction.onLoadMasterPriorities, (state: AppReducerState, data) => ({
    ...state,
    priorities: data.priorities,
  })),

  //A/C Type
  on(AppAction.onClearMasterAcTypes, (state: AppReducerState) => ({
    ...state,
    acTypes: [],
  })),
  on(AppAction.onLoadMasterAcTypes, (state: AppReducerState, data) => ({
    ...state,
    acTypes: data.acTypes,
  })),

  //A/C Reg
  on(AppAction.onClearMasterAcRegs, (state: AppReducerState) => ({
    ...state,
    acRegs: [],
  })),
  on(AppAction.onLoadMasterAcRegs, (state: AppReducerState, data) => ({
    ...state,
    acRegs: data.acRegs,
  })),

  //Category
  on(AppAction.onClearMasterCategories, (state: AppReducerState) => ({
    ...state,
    categories: [],
  })),
  on(AppAction.onLoadMasterCategories, (state: AppReducerState, data) => ({
    ...state,
    categories: data.categories,
  })),

  //Option
  on(AppAction.onClearMasterOptions, (state: AppReducerState) => ({
    ...state,
    options: [],
  })),
  on(AppAction.onLoadMasterOptions, (state: AppReducerState, data) => ({
    ...state,
    options: data.options,
  })),

  //Notice Status
  on(AppAction.onClearMasterNoticeStatuses, (state: AppReducerState) => ({
    ...state,
    noticeStatuses: [],
  })),
  on(AppAction.onLoadMasterNoticeStatuses, (state: AppReducerState, data) => ({
    ...state,
    noticeStatuses: data.noticeStatuses,
  })),

  //Reason
  on(AppAction.onClearMasterReasons, (state: AppReducerState) => ({
    ...state,
    reasons: [],
  })),
  on(AppAction.onLoadMasterReasons, (state: AppReducerState, data) => ({
    ...state,
    reasons: data.reasons,
  })),

  //Next Unit
  on(AppAction.onClearMasterNextUnits, (state: AppReducerState) => ({
    ...state,
    nextUnits: [],
  })),
  on(AppAction.onLoadMasterNextUnits, (state: AppReducerState, data) => ({
    ...state,
    nextUnits: data.nextUnits,
  })),
  //#endregion  //*======== Master Data =====================

  //#region  //*============== Search Result =============
  //Selected A/C Type
  on(
    AppAction.onClearSearchResultSelectedAcTypes,
    (state: AppReducerState) => ({
      ...state,
      selectedAcTypes: [],
    })
  ),
  on(
    AppAction.onLoadSearchResultSelectedAcTypes,
    (state: AppReducerState, data) => ({
      ...state,
      selectedAcTypes: data.selectedAcTypes,
    })
  ),

  //Selected A/C Reg
  on(AppAction.onClearSearchResultSelectedAcRegs, (state: AppReducerState) => ({
    ...state,
    selectedAcRegs: [],
  })),
  on(
    AppAction.onLoadSearchResultSelectedAcRegs,
    (state: AppReducerState, data) => ({
      ...state,
      selectedAcRegs: data.selectedAcRegs,
    })
  )
  //#endregion  //*=========== Search Result =============
);
