import { createFeatureSelector } from '@ngrx/store';
import { HilFeature, HilFeatureState } from './dashboard.feature';

export const HilState = createFeatureSelector<HilFeatureState>(HilFeature.name);
