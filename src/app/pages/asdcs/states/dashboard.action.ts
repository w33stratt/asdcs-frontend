import { createAction, props } from '@ngrx/store';
import { AsdcsdActionType } from './dashboard.action.type';
import { ListCardAsdcsDTO } from '../dto/list-card-asdcs.dto';
import { FollowOnItemDTO } from 'src/app/core/dtos/follow-on/list-follow-on.dto';

export const onClearListAsdcs = createAction(
  AsdcsdActionType.ON_LIST_ASDCS_DATA_CLEAR
);

export const onLoadListAsdcs = createAction(
  AsdcsdActionType.ON_LIST_ASDCS_DATA_LOAD,
  props<ListCardAsdcsDTO>()
);

export const onClearSelectedListAsdcs = createAction(
  AsdcsdActionType.ON_SELECTED_LIST_ASDCS_DATA_CLEAR
);

export const onLoadSelectedListAsdcs = createAction(
  AsdcsdActionType.ON_SELECTED_LIST_ASDCS_DATA_LOAD,
  props<ListCardAsdcsDTO>()
);

export const onClearDetailAsdcs = createAction(
  AsdcsdActionType.ON_DETAIL_ASDCS_DATA_CLEAR
);

export const onLoadDetailLAsdcs = createAction(
  AsdcsdActionType.ON_DETAIL_ASDCS_DATA_LOAD,
  props<ListCardAsdcsDTO>()
);

export const onClearListFollowOn = createAction(
  AsdcsdActionType.ON_LIST_ASDCS_FOLLOWON_DATA_CLEAR
);

export const onLoadListFollowOn = createAction(
  AsdcsdActionType.ON_LIST_ASDCS_FOLLOWON_DATA_LOAD,
  props<FollowOnItemDTO>()
);

// Clear all state
export const resetASDCSState = createAction('[ASDCS] Reset State');
