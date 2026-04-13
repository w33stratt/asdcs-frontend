export enum AppActionType {
  RESET_ALL_STATE = '[App] Reset State',

  //#region  //*=========== Master Data ===========

  // Status
  ON_MASTER_STATUS_CLEAR = '[Action: MASTER_STATUS] => On Master Status Clear',
  ON_MASTER_STATUS_LOAD = '[Action: MASTER_STATUS] => On Master Status Load',
  ON_SEARCH_RESULT_SELECTED_STATUS_LOAD = '[Action: SEARCH_RESULT_SELECTED_STATUS] => On Search Result Selected Status Load',
  ON_SEARCH_RESULT_SELECTED_STATUS_CLEAR = '[Action: SEARCH_RESULT_SELECTED_STATUS] => On Search Result Selected Status Clear',

  // Customer
  ON_MASTER_CUSTOMER_CLEAR = '[Action: MASTER_CUSTOMER] => On Master Customer Clear',
  ON_MASTER_CUSTOMER_LOAD = '[Action: MASTER_CUSTOMER] => On Master Customer Load',
  ON_SEARCH_RESULT_SELECTED_CUSTOMER_LOAD = '[Action: SEARCH_RESULT_SELECTED_CUSTOMER] => On Search Result Selected Status Load',
  ON_SEARCH_RESULT_SELECTED_CUSTOMER_CLEAR = '[Action: SEARCH_RESULT_SELECTED_CUSTOMER] => On Search Result Selected Status Clear',

  // Priority
  ON_MASTER_PRIORITY_CLEAR = '[Action: MASTER_PRIORITY] => On Master Priority Clear',
  ON_MASTER_PRIORITY_LOAD = '[Action: MASTER_PRIORITY] => On Master Priority Load',
  ON_SEARCH_RESULT_SELECTED_PRIORITY_LOAD = '[Action: SEARCH_RESULT_SELECTED_PRIORITY] => On Search Result Selected Priority Load',
  ON_SEARCH_RESULT_SELECTED_PRIORITY_CLEAR = '[Action: SEARCH_RESULT_SELECTED_PRIORITY] => On Search Result Selected Priority Clear',

  // A/C TYPE
  ON_MASTER_AC_TYPE_CLEAR = '[Action: MASTER_AC_TYPE] => On Master AC Type Clear',
  ON_MASTER_AC_TYPE_LOAD = '[Action: MASTER_AC_TYPE] => On Master AC Type Load',

  // A/C REG
  ON_MASTER_AC_REG_CLEAR = '[Action: MASTER_AC_REG] => On Master AC Reg Clear',
  ON_MASTER_AC_REG_LOAD = '[Action: MASTER_AC_REG] => On Master AC Reg Load',

  // Category
  ON_MASTER_CATEGORY_CLEAR = '[Action: MASTER_CATEGORY] => On Master Category Clear',
  ON_MASTER_CATEGORY_LOAD = '[Action: MASTER_CATEGORY] => On Master Category Load',
  ON_SEARCH_RESULT_SELECTED_CATEGORY_LOAD = '[Action: SEARCH_RESULT_SELECTED_CATEGORY] => On Search Result Selected Category Load',
  ON_SEARCH_RESULT_SELECTED_CATEGORY_CLEAR = '[Action: SEARCH_RESULT_SELECTED_CATEGORY] => On Search Result Selected Category Clear',

  // Option
  ON_MASTER_OPTION_CLEAR = '[Action: MASTER_OPTION] => On Master Option Clear',
  ON_MASTER_OPTION_LOAD = '[Action: MASTER_OPTION] => On Master Option Load',
  ON_SEARCH_RESULT_SELECTED_OPTION_LOAD = '[Action: SEARCH_RESULT_SELECTED_OPTION] => On Search Result Selected Option Load',
  ON_SEARCH_RESULT_SELECTED_OPTION_CLEAR = '[Action: SEARCH_RESULT_SELECTED_OPTION] => On Search Result Selected Option Clear',
  
  // Reason
  ON_MASTER_REASON_CLEAR = '[Action: MASTER_REASON] => On Master Reason Clear',
  ON_MASTER_REASON_LOAD = '[Action: MASTER_REASON] => On Master Reason Load',
  ON_SEARCH_RESULT_SELECTED_REASON_LOAD = '[Action: SEARCH_RESULT_SELECTED_REASON] => On Search Result Selected Reason Load',
  ON_SEARCH_RESULT_SELECTED_REASON_CLEAR = '[Action: SEARCH_RESULT_SELECTED_REASON] => On Search Result Selected Reason Clear',

  // Notice Status
  ON_MASTER_NOTICE_STATUS_CLEAR = '[Action: MASTER_NOTICE_STATUS] => On Master Notice Status Clear',
  ON_MASTER_NOTICE_STATUS_LOAD = '[Action: MASTER_NOTICE_STATUS] => On Master Notice Status Load',
  ON_SEARCH_RESULT_SELECTED_NOTICE_STATUS_LOAD = '[Action: SEARCH_RESULT_SELECTED_NOTICE_STATUS] => On Search Result Selected Notice Status Load',
  ON_SEARCH_RESULT_SELECTED_NOTICE_STATUS_CLEAR = '[Action: SEARCH_RESULT_SELECTED_NOTICE_STATUS] => On Search Result Selected Notice Status Clear',

  // Next Unit
  ON_MASTER_NEXT_UNIT_CLEAR = '[Action: MASTER_NEXT_UNIT] => On Master Next Unit Clear',
  ON_MASTER_NEXT_UNIT_LOAD = '[Action: MASTER_NEXT_UNIT] => On Master Next Unit Load',
  //#endregion  //*======== MASTER DATA ===========

  //#region  //*=========== SEARCH RESULT ===========
  // A/C TYPE
  ON_SEARCH_RESULT_SELECTED_AC_TYPE_CLEAR = '[Action:SEARCH_RESULT_SELECTED_AC_TYPE] => On Search Result Selected AC Type Clear',
  ON_SEARCH_RESULT_SELECTED_AC_TYPE_LOAD = '[Action: SEARCH_RESULT_SELECTED_AC_TYPE] => OnSearch Result Selected AC Type Load',

  // A/C REG
  ON_SEARCH_RESULT_SELECTED_AC_REG_CLEAR = '[Action: SEARCH_RESULT_SELECTED_AC_REG] => On Search Result Selected AC Reg Clear',
  ON_SEARCH_RESULT_SELECTED_AC_REG_LOAD = '[Action: SEARCH_RESULT_SELECTED_AC_REG] => On Search Result Selected AC Reg Load',
  //#region  //*=========== SEARCH RESULT ===========
}
