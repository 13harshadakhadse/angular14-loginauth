import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { client } from '../model/class/client';
import { APIRespModel } from '../model/interface/role';

@Injectable({
  providedIn: 'root'
})
export class ClientService {

  http = inject(HttpClient)
  constructor() { }

// service for client

  getAllClients(): Observable <APIRespModel>{
    return this.http.get<APIRespModel>("api/ClientStrive/GetAllClients")
  }

  getClientProject():Observable<APIRespModel>{
    return this.http.get<APIRespModel>("api/ClientStrive/GetAllClientProjects")
  }

  addUpdate(obj: client): Observable <APIRespModel>{
    return this.http.post<APIRespModel>("api/ClientStrive/AddUpdateClient", obj)
  }

  deleteClientById(id: number):Observable<APIRespModel>{
    return this.http.delete<APIRespModel>("api/ClientStrive/DeleteClientByClientId?clientId=" + id)
  }

  getAllUser(){
    return this.http.get("https://jsonplaceholder.typicode.com/users")
  }

  // service for employee

   getAllEmployee(): Observable <APIRespModel>{
    return this.http.get<APIRespModel>("api/ClientStrive/GetAllEmployee")
  }

   addUpdateClientProject(payload: client): Observable <APIRespModel>{
    return this.http.post<APIRespModel>("api/ClientStrive/AddUpdateClientProject", payload)
  }


  addEmployee(obj: client): Observable <APIRespModel>{
    return this.http.post<APIRespModel>("api/ClientStrive/CreateNewEmploye", obj)
  }
  updateEmployee(obj: client): Observable <APIRespModel>{
    return this.http.put<APIRespModel>("api/ClientStrive/UpdateEmployee", obj)
  }

   deleteEmloyeeById(id: number):Observable<APIRespModel>{
    return this.http.delete<APIRespModel>("api/ClientStrive/DeleteEmployeeByEmpId?EmpId=" + id)
  }
}
