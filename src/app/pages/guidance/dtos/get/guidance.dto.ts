export interface GuidanceDTO {
  id: number;
  uniqueId: string;
  title: string;
  description: string;
  createdBy: string | null;
  updatedBy: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface RequestGetGuidanceParamsDTO {
  page?: number | null;
  perPage?: number | null;
  title?: string | null;
}

export interface ResultGetGuidanceParamsDTO {
  page: number | null;
  perPage: number | null;
  title: string | null;
}
