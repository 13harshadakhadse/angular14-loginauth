import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { APIRespModel } from '../model/interface/role';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MasterService {
  subscribe(arg0: (resp: any) => void) {
    throw new Error('Method not implemented.');
  }

  http= inject(HttpClient)

  constructor() { }

  getDesignation(): Observable<APIRespModel>{
   return this.http.get<APIRespModel>("api/ClientStrive/GetAllDesignation")
  }

}
