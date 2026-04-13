import { createAction, props } from '@ngrx/store';
import { HilActionType } from './dashboard.action.type';
import { ListCardHilDTO } from '../dto/card-list-hil.dto';
import { FollowOnItemDTO } from '../../../core/dtos/follow-on/list-follow-on.dto';
import {
  HILByAircraftTypePerWeekDTO,
  HILByOptionPerTypeDTO,
  HILWithoutFollowOnDTO,
} from '../dto/hil-dashboard.dto';

//#region  //*=========== Dashboard ================

export const onClearHilByAircraftTypePerWeek = createAction(
  HilActionType.ON_HIL_BY_AIRCRAFT_TYPE_PER_WEEK_DATA_CLEAR
);

export const onLoadHilByAircraftTypePerWeek = createAction(
  HilActionType.ON_HIL_BY_AIRCRAFT_TYPE_PER_WEEK_DATA_LOAD,
  props<HILByAircraftTypePerWeekDTO>()
);

export const onClearHilByOptionPerType = createAction(
  HilActionType.ON_HIL_BY_OPTION_PER_TYPE_DATA_CLEAR
);

export const onLoadHilByOptionPerType = createAction(
  HilActionType.ON_HIL_BY_OPTION_PER_TYPE_DATA_LOAD,
  props<HILByOptionPerTypeDTO>()
);

export const onClearHILWithoutFollowOn = createAction(
  HilActionType.ON_HIL_WITHOUT_FOLLOW_ON_DATA_CLEAR
);

export const onLoadHILWithoutFollowOn = createAction(
  HilActionType.ON_HIL_WITHOUT_FOLLOW_ON_DATA_LOAD,
  props<HILWithoutFollowOnDTO>()
);

//#endregion  //*======== Dashboard ================

//#region  //*=========== Card ================
export const onClearListHil = createAction(
  HilActionType.ON_LIST_HIL_DATA_CLEAR
);

export const onLoadListHil = createAction(
  HilActionType.ON_LIST_HIL_DATA_LOAD,
  props<ListCardHilDTO>()
);

export const onClearSelectedListHil = createAction(
  HilActionType.ON_SELECTED_LIST_HIL_DATA_CLEAR
);

export const onLoadSelectedListHil = createAction(
  HilActionType.ON_SELECTED_LIST_HIL_DATA_LOAD,
  props<ListCardHilDTO>()
);

export const onClearDetailHil = createAction(
  HilActionType.ON_DETAIL_HIL_DATA_CLEAR
);

export const onLoadDetailLHil = createAction(
  HilActionType.ON_DETAIL_HIL_DATA_LOAD,
  props<ListCardHilDTO>()
);

export const onClearListFollowOn = createAction(
  HilActionType.ON_LIST_HIL_FOLLOWON_DATA_CLEAR
);

export const onLoadListFollowOn = createAction(
  HilActionType.ON_LIST_HIL_FOLLOWON_DATA_LOAD,
  props<FollowOnItemDTO>()
);

//#endregion  //*=========== Card =============

// Clear ALl state
export const resetHILState = createAction('[HIL] Reset State');
