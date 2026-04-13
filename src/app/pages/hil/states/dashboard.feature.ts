import { createFeature, createReducer, on } from '@ngrx/store';
import * as DashboardAction from './dashboard.action';
import { ListCardHilDTO } from '../dto/card-list-hil.dto';
import { FollowOnItemDTO } from '../../../core/dtos/follow-on/list-follow-on.dto';
import {
  HILByAircraftTypePerWeekDTO,
  HILByOptionPerTypeDTO,
  HILWithoutFollowOnDTO,
} from '../dto/hil-dashboard.dto';

export interface HilFeatureState {
  hilByAircraftTypePerWeek: HILByAircraftTypePerWeekDTO;
  hilByOptionPerType: HILByOptionPerTypeDTO;
  hilWithoutFollowOn: HILWithoutFollowOnDTO;
  listHil: ListCardHilDTO[];
  selectedListHil: ListCardHilDTO;
  detailHil: ListCardHilDTO;
  listFollowOn: FollowOnItemDTO[];
}

const initialState: HilFeatureState = {
  hilByAircraftTypePerWeek: null,
  hilByOptionPerType: null,
  hilWithoutFollowOn: null,
  listHil: [],
  selectedListHil: null,
  detailHil: null,
  listFollowOn: [],
};

export const HilFeature = createFeature({
  name: 'HilFeature',
  reducer: createReducer(
    initialState,

    //#region  //*=========== Dashboard ================
    on(
      DashboardAction.onClearHilByAircraftTypePerWeek,
      (state: HilFeatureState) => ({
        ...state,
        hilByAircraftTypePerWeek: null,
      })
    ),

    on(
      DashboardAction.onLoadHilByAircraftTypePerWeek,
      (state: HilFeatureState, data: HILByAircraftTypePerWeekDTO) => ({
        ...state,
        hilByAircraftTypePerWeek: data,
      })
    ),

    on(DashboardAction.onClearHilByOptionPerType, (state: HilFeatureState) => ({
      ...state,
      hilByOptionPerType: null,
    })),

    on(
      DashboardAction.onLoadHilByOptionPerType,
      (state: HilFeatureState, data: HILByOptionPerTypeDTO) => ({
        ...state,
        hilByOptionPerType: data,
      })
    ),

    on(DashboardAction.onClearHILWithoutFollowOn, (state: HilFeatureState) => ({
      ...state,
      hilWithoutFollowOn: null,
    })),

    on(
      DashboardAction.onLoadHILWithoutFollowOn,
      (state: HilFeatureState, data: HILWithoutFollowOnDTO) => ({
        ...state,
        hilWithoutFollowOn: data,
      })
    ),
    //#endregion  //*======== Dashboard ================

    //#region  //*=========== Card =====================
    on(DashboardAction.onClearListHil, (state: HilFeatureState) => ({
      ...state,
      listHil: [],
    })),

    on(
      DashboardAction.onLoadListHil,
      (state: HilFeatureState, data: ListCardHilDTO) => ({
        ...state,
        listHil: [...state.listHil, data],
      })
    ),

    //Selected List
    on(DashboardAction.onClearSelectedListHil, (state: HilFeatureState) => ({
      ...state,
      selectedListHil: null,
    })),

    on(
      DashboardAction.onLoadSelectedListHil,
      (state: HilFeatureState, data: ListCardHilDTO) => ({
        ...state,
        selectedListHil: data,
      })
    ),

    // Detail Hil
    on(DashboardAction.onClearDetailHil, (state: HilFeatureState) => ({
      ...state,
      detailHil: null,
    })),

    on(
      DashboardAction.onLoadDetailLHil,
      (state: HilFeatureState, data: ListCardHilDTO) => ({
        ...state,
        detailHil: data,
      })
    ),

    // listFollowOn
    on(DashboardAction.onClearListFollowOn, (state: HilFeatureState) => ({
      ...state,
      listFollowOn: [],
    })),

    on(
      DashboardAction.onLoadListFollowOn,
      (state: HilFeatureState, data: FollowOnItemDTO) => ({
        ...state,
        listFollowOn: [...state.listFollowOn, data],
      })
    ),
    //#endregion  //*======== Card =====================

    on(DashboardAction.resetHILState, () => initialState)
  ),
});
