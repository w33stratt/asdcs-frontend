export enum HilActionType {
  //#region  //*=========== Dashboard ===========

  // Hil By Aircraft Type Per Week
  ON_HIL_BY_AIRCRAFT_TYPE_PER_WEEK_DATA_CLEAR = '[Action: HIL_BY_AIRCRAFT_TYPE_PER_WEEK] => On HIL By Aircraft Type Per Week Clear',
  ON_HIL_BY_AIRCRAFT_TYPE_PER_WEEK_DATA_LOAD = '[Action: HIL_BY_AIRCRAFT_TYPE_PER_WEEK] => On HIL By Aircraft Type Per Week Load',

  // Hil By Option Per Type
  ON_HIL_BY_OPTION_PER_TYPE_DATA_CLEAR = '[Action: HIL_BY_OPTION_PER_TYPE] => On HIL By Option Per Type Clear',
  ON_HIL_BY_OPTION_PER_TYPE_DATA_LOAD = '[Action: HIL_BY_OPTION_PER_TYPE] => On HIL By Option Per Type Load',

  // HIL Without Follow On
  ON_HIL_WITHOUT_FOLLOW_ON_DATA_CLEAR = '[Action: HIL_BY_OPTION_PER_TYPE] => On HIL Without Follow on Clear',
  ON_HIL_WITHOUT_FOLLOW_ON_DATA_LOAD = '[Action: HIL_BY_OPTION_PER_TYPE] => On HIL Without Follow on Load',

  //#endregion  //*======== Dashboard ===========

  //#region  //*=========== Card ================

  // LIST HIL
  ON_LIST_HIL_DATA_CLEAR = '[Action: LIST_HIL] => On LIST_HIL DATA Clear',
  ON_LIST_HIL_DATA_LOAD = '[Action: LIST_HIL] => On LIST_HIL DATA Load',
  // SELECTED HIL
  ON_SELECTED_LIST_HIL_DATA_CLEAR = '[Action: SELECTED_LIST_HIL] => On SELECTED_LIST_HIL DATA Clear',
  ON_SELECTED_LIST_HIL_DATA_LOAD = '[Action: SELECTED_LIST_HIL] => On SELECTED_LIST_HIL DATA Load',
  // DETAIL HIL
  ON_DETAIL_HIL_DATA_CLEAR = '[Action: DETAIL_HIL] => On DETAIL_HIL DATA Clear',
  ON_DETAIL_HIL_DATA_LOAD = '[Action: DETAIL_HIL] => On DETAIL_HIL DATA Load',
  // LIST HIL FOLLOW ON
  ON_LIST_HIL_FOLLOWON_DATA_CLEAR = '[Action: LIST_HIL_FOLLOWON] => On LIST_HIL_FOLLOWON DATA Clear',
  ON_LIST_HIL_FOLLOWON_DATA_LOAD = '[Action: LIST_HIL_FOLLOWON] => On LIST_HIL_FOLLOWON DATA Load',

  //#endregion  //*======== Card ===============
}
