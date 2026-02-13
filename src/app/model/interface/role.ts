export interface IRole {
    roleId: number;
    role: string
}

export interface IDesignation{
    designation: string;
    designationId: number
}

export interface APIRespModel{
    message: string;
    result: boolean
    data: []
}

export interface Employee{
      empName :  string;
       empId :string;
       empCode : string;
       empEmailId :  string;
       empDesignation :  string;
       role : string;
}
export interface ClientProject {
    empName: string,
    empId: number,
    empCode: string,
    empEmailId: string,
    empDesignation: string,
    projectName: string,
    startDate: Date,
    expectedEndDate: Date,
    clientName: string,
    clientProjectId: number
}
