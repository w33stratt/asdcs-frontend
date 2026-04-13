export interface FollowOnResultDTO {
  followOnMaterial: {
    idFollowOnMaterial: number;
    followOnId: number;
    partNumber: string;
    partName: string;
    snIn: string;
    snOut: string;
    authorName: string;
    createdAt: string;
    updatedAt: string;
  };
}

export interface FollowOnResultHilDTO extends FollowOnResultDTO {
  followOn: {
    idFollowOn: number;
    hilItemId: string;
    followOnDescription: string;
    authorUnit: string;
    authorName: string;
    nextHandlingUnit: string;
    reasonId: number;
    reasonDescription: string;
    followOnDate: string;
    createdAt: string;
    updatedAt: string;
  };
}

export interface FollowOnResultAsdcsDTO extends FollowOnResultDTO {
  followOn: {
    idFollowOn: number;
    asdcsItemId: string;
    followOnDescription: string;
    authorUnit: string;
    authorName: string;
    nextHandlingUnit: string;
    reasonId: number;
    reasonDescription: string;
    followOnDate: string;
    createdAt: string;
    updatedAt: string;
  };
}
