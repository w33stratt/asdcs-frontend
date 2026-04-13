import { createFeature, createReducer, on } from '@ngrx/store';
import * as DashboardAction from './dashboard.action';
import { ListCardAsdcsDTO } from '../dto/list-card-asdcs.dto';
import { FollowOnItemDTO } from 'src/app/core/dtos/follow-on/list-follow-on.dto';

export interface AsdcsFeatureState {
  listAsdcs: ListCardAsdcsDTO[];
  selectedListAsdcs: ListCardAsdcsDTO;
  detailAsdcs: ListCardAsdcsDTO;
  listAsdcsFollowOn: FollowOnItemDTO[];
}

const initialState: AsdcsFeatureState = {
  listAsdcs: [],
  selectedListAsdcs: null,
  detailAsdcs: null,
  listAsdcsFollowOn: [],
};

export const AsdcsFeature = createFeature({
  name: 'AsdcsFeature',
  reducer: createReducer(
    initialState,

    // list asdcs
    on(DashboardAction.onClearListAsdcs, (state: AsdcsFeatureState) => ({
      ...state,
      listAsdcs: [],
    })),

    on(
      DashboardAction.onLoadListAsdcs,
      (state: AsdcsFeatureState, data: ListCardAsdcsDTO) => ({
        ...state,
        listAsdcs: [...state.listAsdcs, data],
      })
    ),

    // list selected asdcs
    on(
      DashboardAction.onClearSelectedListAsdcs,
      (state: AsdcsFeatureState) => ({
        ...state,
        selectedListAsdcs: null,
      })
    ),

    on(
      DashboardAction.onLoadSelectedListAsdcs,
      (state: AsdcsFeatureState, data: ListCardAsdcsDTO) => ({
        ...state,
        selectedListAsdcs: data,
      })
    ),

    // Detail Hil
    on(DashboardAction.onClearDetailAsdcs, (state: AsdcsFeatureState) => ({
      ...state,
      detailAsdcs: null,
    })),

    on(
      DashboardAction.onLoadDetailLAsdcs,
      (state: AsdcsFeatureState, data: ListCardAsdcsDTO) => ({
        ...state,
        detailAsdcs: data,
      })
    ),

    // listFollowOn
    on(DashboardAction.onClearListFollowOn, (state: AsdcsFeatureState) => ({
      ...state,
      listAsdcsFollowOn: [],
    })),

    on(
      DashboardAction.onLoadListFollowOn,
      (state: AsdcsFeatureState, data: FollowOnItemDTO) => ({
        ...state,
        listAsdcsFollowOn: [...state.listAsdcsFollowOn, data],
      })
    ),

    on(DashboardAction.resetASDCSState, () => initialState)
  ),
});
