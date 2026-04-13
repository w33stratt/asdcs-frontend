import { FollowOnItemDTO } from '../../../core/dtos/follow-on/list-follow-on.dto';

export interface ListCardHilDTO {
  uniqueIndex: number | null;
  hilItemId: string | null;
  hilSubject: string | null;
  description: string | null;
  dateOccur: string | null;
  dueDate: string | null;
  dateClose: string | null;
  dateInsert: string | null;
  flightNumber: string | null;
  statusId: string | null;
  statusDescription: string | null;
  categoryId: string | null;
  category: string | null;
  categoryDescription: string | null;
  aircraftRegistration: string | null;
  aircraftType: string | null;
  station: any | null; //TODO: add spesific type
  stationClose: string | null;
  optionId: number | null;
  option: string | null;
  ataNumber: string | null;
  subAtaNumber: string | null;
  seqNumber: string | null;
  sapTechlog: string | null;
  reference: any | null; //TODO: add spesific type
  ddgReference: string | null;
  customerCode: string | null;
  priorityId: string | null;
  priority: string | null;
  dueStatus: string | null;
  noticeStatus: string | null;
  listFollowOn: FollowOnItemDTO[] | null;
  lastFollowOnDescription: string | null;
  repetitive: string;
}
