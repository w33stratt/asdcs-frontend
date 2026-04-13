export interface BaseParamsDTO {
  page?: number;
  perPage?: number;
}

//#region  //*============== card ========================
export interface RequestCardParamsDTO extends BaseParamsDTO {
  id?: string | null;
  itemId?: string | null;
  status?: number | null;
  customer?: string | null;
  actype?: string | null;
  acreg?: string | null;
  categoryId?: string | null;
  optionId?: number | null;
  reason?: string | null;
  noticeStatus?: string | null;
  subject?: string | null;
  ataNumber?: string | null;
  subAtaNumber?: string | null;
  priorityId?: string | null;
  orderBy?: string | null;
  dateOccurFrom?: string | null;
  dateOccurTo?: string | null;
  dueDateFrom?: string | null;
  dueDateTo?: string | null;
  dateCloseFrom?: string | null;
  dateCloseTo?: string | null;
  repetitive?: boolean | null;
}

export interface ResultCardParamsDTO {
  page: number | null;
  perPage: number | null;
  id: string | null;
  itemId: string | null;
  status: number | null;
  customer: string | null;
  priorityId: string | null;
  actype: string[] | null;
  acreg: string[] | null;
  categoryId: string | null;
  optionId: number | null;
  reason: string | null;
  noticeStatus: string | null;
  subject: string | null;
  ataNumber: string | null;
  subAtaNumber: string | null;
  orderBy: string | null;
  dateOccurFrom: string | null;
  dateOccurTo: string | null;
  dueDateFrom: string | null;
  dueDateTo: string | null;
  dateCloseFrom: string | null;
  dateCloseTo: string | null;
}
//#endregion  //*=========== Card ========================

//#region  //*=========== Master Data ========================
export interface StatusParamsDTO extends BaseParamsDTO {
  statusDesc?: string | null;
  statusNo?: number | null;
  appType: string | null;
}

export interface ACRegParamsDTO extends BaseParamsDTO {
  id?: string | null;
  aircraftRegistration?: string | null;
  aircraftType?: string | null;
  customer?: string | null;
}

export interface ACTypeParamsDTO extends BaseParamsDTO {
  id?: string | null;
  aircraftType?: string | null;
  customer?: string | null;
}

export interface CategoryParamsDTO extends BaseParamsDTO {
  categoryNo?: string | null;
  category?: string | null;
}

export interface CustomerParamsDTO extends BaseParamsDTO {
  customer?: string | null;
}

export interface OptionParamsDTO extends BaseParamsDTO { }

export interface PriorityParamsDTO extends BaseParamsDTO {
  id?: string | null;
  priority?: string | null;
}

export interface ReasonParamsDTO extends BaseParamsDTO {
  id?: string | null;
  description?: string | null;
  category?: string | null;
}

export interface NoticeStatusParamsDTO extends BaseParamsDTO {
  id?: string | null;
  description?: string | null;
  type?: string | null;
}
//#endregion  //*=========== Master Data =====================
