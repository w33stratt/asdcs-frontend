export interface PersonalInformationDTO {
  personalEmail: string;
  personalTitle: string;
  personalName: string;
  personalNumber: string;
  personalUnit: string;
  personalImage: string;
}

export interface RoleCheckDTO {
  data: PersonalInformationDTO;
  roles: string[];
}
