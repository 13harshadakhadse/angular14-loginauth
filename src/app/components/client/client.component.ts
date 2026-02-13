import { Component, inject, OnInit, signal } from '@angular/core';
import { client } from '../../model/class/client';
import { FormsModule } from '@angular/forms';
import { ClientService } from '../../service/client.service';
import { APIRespModel, ClientProject } from '../../model/interface/role';
import { AsyncPipe, DatePipe, UpperCasePipe } from '@angular/common';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-client',
  imports: [FormsModule, UpperCasePipe, DatePipe, AsyncPipe],
  templateUrl: './client.component.html',
  styleUrl: './client.component.css'
})
export class ClientComponent implements OnInit {
[x: string]: any;

  
  currentDate = new Date()

  firstName = signal("Harshad")

  clientService = inject(ClientService)
  

  cilentObj: client = new client;
  cilentList: client[] = [];
  userList$ : Observable<any> = new Observable<any[]>

  projectList = signal<ClientProject[]>([])

  ngOnInit(): void {
    const name = this.firstName()
    console.log(name)
    this.loadClient()
    this.getClientProjects

  this.userList$ = this.clientService.getAllUser()
    
  }


  getClientProjects(){
    this.clientService.getClientProject().subscribe((resp =>{
      this.projectList.set(resp?.data)
    }))
  }

  shaneFirstName(){
    this.firstName.set("KHADSE")
  }

  loadClient() {
    this.clientService.getAllClients().subscribe((res: APIRespModel) => {
      this.cilentList = res.data
    })
  }

  onSaveClient() {
    this.clientService.addUpdate(this.cilentObj).subscribe((res: APIRespModel) => {
      if (res.result) {
        alert("Client created sucess")
        this.loadClient()
        this.cilentObj = new client
      } else {
        alert(res?.message)
      }
    })
  }

  onEdit( data : client){
    this.cilentObj = data
  }

  onDeleteClient(id: number) {
    const isDelete = confirm("Do you want to delete")
    if (isDelete) {
      this.clientService.deleteClientById(id).subscribe((res: APIRespModel) => {
        if (res.result) {
          alert("Client Deleted Sucess")
          this.loadClient()
          this.cilentObj = new client
        } else {
          alert(res?.message)
        }
      })
    }

  }
}
