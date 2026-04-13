//#region  //*=========== Master Data ================

import { createAction, props } from '@ngrx/store';
import { AppActionType } from './app.action.type';
import { StatusDTO } from '../dtos/master-data/status.dto';
import { CustomerDTO } from '../dtos/master-data/customer.dto';
import { PriorityDTO } from '../dtos/master-data/priority.dto';
import { ACTypeDTO } from '../dtos/master-data/ac-type.dto';
import { ACRegDTO } from '../dtos/master-data/ac-reg.dto';
import { CategoryDTO } from '../dtos/master-data/category.dto';
import { OptionDTO } from '../dtos/master-data/option.dto';
import { NoticeStatusDTO } from '../dtos/master-data/notice-status.dto';
import { ReasonDTO } from '../dtos/master-data/reason.dto';
import { NextUnitDTO } from '../dtos/master-data/next-unit-dto';

export const onResetAppStates = createAction(AppActionType.RESET_ALL_STATE);

//#region  //*=========== Master Data =============
export const onClearMasterStatuses = createAction(
  AppActionType.ON_MASTER_STATUS_CLEAR
);

export const onLoadMasterStatuses = createAction(
  AppActionType.ON_MASTER_STATUS_LOAD,
  props<{ statuses: StatusDTO[] }>()
);

export const onClearMasterCustomers = createAction(
  AppActionType.ON_MASTER_CUSTOMER_CLEAR
);

export const onLoadMasterCustomers = createAction(
  AppActionType.ON_MASTER_CUSTOMER_LOAD,
  props<{ customers: CustomerDTO[] }>()
);

export const onClearMasterPriorities = createAction(
  AppActionType.ON_MASTER_PRIORITY_CLEAR
);

export const onLoadMasterPriorities = createAction(
  AppActionType.ON_MASTER_PRIORITY_LOAD,
  props<{ priorities: PriorityDTO[] }>()
);

export const onClearMasterAcTypes = createAction(
  AppActionType.ON_MASTER_AC_TYPE_CLEAR
);

export const onLoadMasterAcTypes = createAction(
  AppActionType.ON_MASTER_AC_TYPE_LOAD,
  props<{ acTypes: ACTypeDTO[] }>()
);

export const onClearMasterAcRegs = createAction(
  AppActionType.ON_MASTER_AC_REG_CLEAR
);

export const onLoadMasterAcRegs = createAction(
  AppActionType.ON_MASTER_AC_REG_LOAD,
  props<{ acRegs: ACRegDTO[] }>()
);

export const onClearMasterCategories = createAction(
  AppActionType.ON_MASTER_CATEGORY_CLEAR
);

export const onLoadMasterCategories = createAction(
  AppActionType.ON_MASTER_CATEGORY_LOAD,
  props<{ categories: CategoryDTO[] }>()
);

export const onClearMasterOptions = createAction(
  AppActionType.ON_MASTER_OPTION_CLEAR
);

export const onLoadMasterOptions = createAction(
  AppActionType.ON_MASTER_OPTION_LOAD,
  props<{ options: OptionDTO[] }>()
);

export const onClearMasterNoticeStatuses = createAction(
  AppActionType.ON_MASTER_NOTICE_STATUS_CLEAR
);

export const onLoadMasterNoticeStatuses = createAction(
  AppActionType.ON_MASTER_NOTICE_STATUS_LOAD,
  props<{ noticeStatuses: NoticeStatusDTO[] }>()
);

export const onClearMasterReasons = createAction(
  AppActionType.ON_MASTER_REASON_CLEAR
);

export const onLoadMasterReasons = createAction(
  AppActionType.ON_MASTER_REASON_LOAD,
  props<{ reasons: ReasonDTO[] }>()
);

export const onClearMasterNextUnits = createAction(
  AppActionType.ON_MASTER_NEXT_UNIT_CLEAR
);

export const onLoadMasterNextUnits = createAction(
  AppActionType.ON_MASTER_NEXT_UNIT_LOAD,
  props<{ nextUnits: NextUnitDTO[] }>()
);
//#endregion  //*=========== Master Data =============

//#region  //*============== Search Result =============
export const onClearSearchResultSelectedAcTypes = createAction(
  AppActionType.ON_SEARCH_RESULT_SELECTED_AC_TYPE_CLEAR
);

export const onLoadSearchResultSelectedAcTypes = createAction(
  AppActionType.ON_SEARCH_RESULT_SELECTED_AC_TYPE_LOAD,
  props<{ selectedAcTypes: ACTypeDTO[] }>()
);

export const onClearSearchResultSelectedAcRegs = createAction(
  AppActionType.ON_SEARCH_RESULT_SELECTED_AC_REG_CLEAR
);

export const onLoadSearchResultSelectedAcRegs = createAction(
  AppActionType.ON_SEARCH_RESULT_SELECTED_AC_REG_LOAD,
  props<{ selectedAcRegs: ACRegDTO[] }>()
);

export const onLoadSearchResultSelectedStatus = createAction(
  AppActionType.ON_SEARCH_RESULT_SELECTED_STATUS_LOAD,
  props<{ selectedStatuses: StatusDTO[] }>()
);

export const onLoadSearchResultSelectedCustomer = createAction(
  AppActionType.ON_SEARCH_RESULT_SELECTED_CUSTOMER_LOAD,
  props<{ selectedCustomer: CustomerDTO[] }>()
);

export const onLoadSearchResultSelectedPriority = createAction(
  AppActionType.ON_SEARCH_RESULT_SELECTED_PRIORITY_LOAD,
  props<{ selectedPriority: PriorityDTO[] }>()
);

export const onLoadSearchResultSelectedNoticeStatus = createAction(
  AppActionType.ON_SEARCH_RESULT_SELECTED_NOTICE_STATUS_LOAD,
  props<{ selectedNoticeStatus: NoticeStatusDTO[] }>()
);

export const onLoadSearchResultSelectedCategory = createAction(
  AppActionType.ON_SEARCH_RESULT_SELECTED_CATEGORY_LOAD,
  props<{ selectedCategory: CategoryDTO[] }>()
);

export const onLoadSearchResultSelectedOption = createAction(
  AppActionType.ON_SEARCH_RESULT_SELECTED_OPTION_LOAD,
  props<{ selectedOption: OptionDTO[] }>()
);

export const onLoadSearchResultSelectedReason = createAction(
  AppActionType.ON_SEARCH_RESULT_SELECTED_REASON_LOAD,
  props<{ selectedReason: ReasonDTO[] }>()
);
//#endregion  //*=========== Search Result =============
