export interface HILDasboardDTO {
  hilByAircraftTypePerWeek: HILByAircraftTypePerWeekDTO;
  hilByOptionPerType: HILByOptionPerTypeDTO;
  hilWithoutFollowOn: HILWithoutFollowOnDTO;
}

export interface HILByAircraftTypePerWeekDTO extends HILDashBoardContentDTO {}
export interface HILByOptionPerTypeDTO extends HILDashBoardContentDTO {}
export interface HILWithoutFollowOnDTO extends HILDashBoardContentDTO {}

export interface HILDashBoardContentDTO {
  series: HILDashboardSerieDTO[];
  categories: string[];
}

export interface HILDashboardSerieDTO {
  name: string;
  data: number[];
}
