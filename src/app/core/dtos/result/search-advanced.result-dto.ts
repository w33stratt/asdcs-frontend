export interface SearchAdvancedResultDTO {
  acreg?: string[] | string | null;
  actype?: string[] | string | null;
  ataNumber?: string;
  dateCloseFrom?: string;
  dateCloseTo?: string;
  dateOccurFrom?: string;
  dateOccurTo?: string;
  dueDateFrom?: string;
  dueDateTo?: string;
  itemId?: string;
  subAtaNumber?: string;
  subject?: string;

  status?: number[] | number | null;
  customer?: string[] | string | null;
  priorityId?: string[] | string | null;
  categoryId?: string[] | string | null;
  optionId?: number[] | number | null;
  reason?: string[] | string | null;
  repetitive?: boolean[] | boolean | null;
  noticeStatus?: string[] | string | null;

}
