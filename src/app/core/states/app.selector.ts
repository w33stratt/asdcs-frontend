import { createFeatureSelector, createSelector } from '@ngrx/store';
import { AppReducerState } from './app.reducer';

export const selectAppState = createFeatureSelector<AppReducerState>('apps');

export const selectAllStates = createSelector(selectAppState, (state) => state);
