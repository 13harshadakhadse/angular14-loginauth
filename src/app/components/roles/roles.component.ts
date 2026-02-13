import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IRole } from '../../model/interface/role';
import { CommonModule } from "@angular/common";

@Component({
  selector: 'app-roles',
  imports: [FormsModule, CommonModule],
  templateUrl: './roles.component.html',
  styleUrl: './roles.component.css'
})
export class RolesComponent implements OnInit{

  roleList :IRole[] = []

  //new way after 16angular
  http = inject(HttpClient);

  // old way to make instinse
  // constructor(
  //   private http : HttpClient 
  // ){}

  ngOnInit(): void {
      this.getRoalApiData()
  }

  getRoalApiData(){

    this.http.get('/api/ClientStrive/GetAllRoles').subscribe((res:any) =>{
      if(res){
        this.roleList = res.data;
      }
    })
  }

}
