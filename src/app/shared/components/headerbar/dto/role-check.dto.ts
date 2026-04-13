interface UserInfo {
    personalNumber: string ,
    personalName: string,
    personalTitle: string,
    personalUnit: string,
    personalEmail: string,
    personalBirthPlace: string,
    personalBirthDate: string,
    personalGrade: string,
    personalImage: string,
    isGmfEmployee: boolean
}

export interface RoleCheckDTO {
    data: UserInfo,
    roles: string[]
}