import { FollowOnItemDTO } from 'src/app/core/dtos/follow-on/list-follow-on.dto';

export interface ListCardAsdcsDTO {
  uniqueIndex: number;
  asdcsItemId: string;
  asdcsSubject: string;
  description: string;
  dateOccur: string;
  dueDate: string;
  dateClose: string | null;
  dateInsert: string;
  flightNumber: string;
  statusId: string;
  statusDescription: string;
  categoryId: string;
  category: string;
  categoryDescription: string;
  aircraftRegistration: string;
  aircraftType: string;
  station: string;
  stationClose: string;
  optionId: number | null;
  option: string | null;
  ataNumber: string;
  subAtaNumber: string;
  seqNumber: string;
  sapTechlog: string;
  lrFh: string | null;
  lrFc: string | null;
  lrCal: string | null;
  reference: any | null; //TODO: specifie type later
  ddgReference: string;
  customerCode: string;
  priorityId: string;
  priority: string;
  dueStatus: string;
  noticeStatus: string;
  listFollowOn: FollowOnItemDTO[] | null;
  repetitive: string;
}
