export interface RequestParamFollowOn {
  followOnDescription: string;
  authorUnit: string;
  authorName: string;
  nextHandlingUnit: string;
  reasonId: number;
  followOnDate: string;
  snIn: string;
  snOut: string;
  partNumber: string;
  partName: string;
  uniqueIndex: number;
}

export interface RequestParamAddFollowOnHIL extends RequestParamFollowOn {
  hilItemId: string;
}

export interface RequestParamAddFollowOnASDCS extends RequestParamFollowOn {
  //asdcsItemId: string; //TODO: uncomment it later
  hilItemId: string; // TODO: delete it later
}
