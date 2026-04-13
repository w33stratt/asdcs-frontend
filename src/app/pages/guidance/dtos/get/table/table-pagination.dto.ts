export interface TablePaginationDTO {
  pagination: boolean;
  page: number;
  show: number;
  role: string;
  is_need_approval?: boolean;
  is_my_project?: boolean;
  sort?: string[];
  search?: string[];
  login_personal_number?: string;
}
