const VERSION = '/v1';
const MASTER = '/master';

export const APIConst = {
  //#region  //*============== Master Data ========================
  MASTER_STATUS: VERSION + MASTER + '/statuses',
  MASTER_ACREG: VERSION + MASTER + '/aircrafts',
  MASTER_ACTYPE: VERSION + MASTER + '/aircraft-types',
  MASTER_CATEGORY: VERSION + MASTER + '/categories',
  MASTER_CUSTOMER: VERSION + MASTER + '/customers',
  MASTER_OPTION: VERSION + MASTER + '/options',
  MASTER_PRIORITY: VERSION + MASTER + '/priorities',
  MASTER_REASON: VERSION + MASTER + '/reasons',
  MASTER_NOTICE_STATUS: VERSION + MASTER + '/notice-statuses',

  NEXT_UNIT: '/unit?cache=true',
  //#endregion  //*=========== Master Data ========================

  //#region  //*============== HIL ========================
  HIL_DASHBOARD: VERSION + '/dashboard/hil',
  HIL_CARD: VERSION + '/hil/cards',
  HIL_CHANGE_OPTION: VERSION + '/hil/change-option',
  HIL_FOLLOW_ON_ADD: VERSION + '/hil/follow-on',
  HIL_CARD_EXPORT: VERSION + '/hil/cards/export',
  //#endregion  //*=========== HIL ==========================

  //#region  //*============== ASDCS ========================
  ASDCS_CARD: VERSION + '/asdcs/cards',
  ASDCS_FOLLOW_ON_ADD: VERSION + '/asdcs/follow-on',
  //#endregion  //*=========== ASDCS ========================

  //#region  //*============== GUIDANCE ====================
  GUIDANCE: VERSION + '/guidance',
  //#region  //*============== GUIDANCE ====================
};
