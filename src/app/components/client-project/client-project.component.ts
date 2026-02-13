import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ClientService } from '../../service/client.service';
import { APIRespModel, Employee } from '../../model/interface/role';
import { client } from '../../model/class/client';

@Component({
  selector: 'app-client-project',
  imports: [ReactiveFormsModule],
  templateUrl: './client-project.component.html',
  styleUrl: './client-project.component.css'
})
export class ClientProjectComponent implements OnInit{

  clienService = inject(ClientService);
  employeList : Employee[]=[];
  cilentList : client[] = [];

  ngOnInit(): void {
     this.getAllEmploye();
     this.getAllClient();
  }

ProjectForm : FormGroup = new FormGroup({
    clientProjectId  :  new FormControl(0), 
    projectName  :   new FormControl(""),
    startDate  :   new FormControl(""),  
    expectedEndDate  :  new FormControl(""),  
    leadByEmpId  : new FormControl(""), 
    completedDate  :   new FormControl("") ,
    contactPerson  :    new FormControl(""),   
    contactPersonContactNo  :    new FormControl(""),
    totalEmpWorking  :  new FormControl(""),
    projectCost  :  new FormControl(""),
    projectDetails  :     new FormControl(""),
    contactPersonEmailId  :    new FormControl(""),
    clientId  :  new FormControl(""),
})

getAllEmploye(){
 this.clienService.getAllEmployee().subscribe((resp: APIRespModel)=>{
    this.employeList= resp.data
      })
}

getAllClient() {
    this.clienService.getAllClients().subscribe((res: APIRespModel) => {
      this.cilentList = res.data
    })
  }

onSaveProject(){

  const formValue = this.ProjectForm.value
  this.clienService.addUpdateClientProject(formValue).subscribe((res:APIRespModel)=>{
    if(res.result){
      alert("Project created successfully")
    }else{
      alert(res.message)
    }
  })
}


onEditClientProject() {
throw new Error('Method not implemented.');
}
onDeleteClientProject(){

}
}
