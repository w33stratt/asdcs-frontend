export interface ObjectResultDTO {
  status: string;
  message: string;
  time: string;
}

//#region  //*================ Get Result ========================
export interface ObjectResultGetDTO<T, R> extends ObjectResultDTO {
  meta: MetaObjectGetDTO<R> | null;
  data: T;
}

export interface MetaObjectGetDTO<T> {
  pagination: {
    currentPage: number;
    totalItemsPerPage: number;
    totalItems: number;
    lastPage: number;
    hasPrev: boolean;
    hasNext: boolean;
  };
  requestParam: T;
  status: string;
}

//#endregion  //*============== Get Result ========================

//#region  //*================= Post Result ========================
export interface ObjectResultPostDTO<T, R> extends ObjectResultDTO {
  meta: MetaObjectPostDTO<R> | null;
  data: T;
}
export interface MetaObjectPostDTO<T> {
  bodyParam: T;
  status: string;
}
//#endregion  //*================= Post Result ========================

//#region  //*================= Put Result ========================
export interface ObjectResultPutDTO<T, R, S> extends ObjectResultDTO {
  meta: MetaObjectPutDTO<R, S> | null;
  data: T;
}

export interface MetaObjectPutDTO<T, R> {
  bodyParam: R;
  bodyRequest: T;
  requestParam: T;
  status: string;
}

//#endregion  //*============== Put Result ========================

//#region  //*================= Delete Result ========================
export interface ObjectResultDeleteDTO<T> extends ObjectResultDTO {
  meta: {
    status: string;
  };
  data: T;
}
//#endregion  //*================= Delete Result ========================

//#region  //*================= Get Detail Result ========================
export interface ObjectResultGetDetailDTO<T> extends ObjectResultDTO {
  meta: {
    status: string;
  };
  data: T;
}
//#endregion  //*================= Get Detail Result ========================
