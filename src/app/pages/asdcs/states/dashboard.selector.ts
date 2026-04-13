import { createFeatureSelector } from '@ngrx/store';
import { AsdcsFeature, AsdcsFeatureState } from './dashboard.feature';

export const AsdcsState = createFeatureSelector<AsdcsFeatureState>(
  AsdcsFeature.name
);
