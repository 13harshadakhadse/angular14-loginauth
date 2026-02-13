import { Component } from '@angular/core';
import { DasignationComponent } from "../dasignation/dasignation.component";
import { RolesComponent } from "../roles/roles.component";
import { CommonModule } from "@angular/common";

@Component({
  selector: 'app-master',
  imports: [DasignationComponent, RolesComponent, CommonModule],
  templateUrl: './master.component.html',
  styleUrl: './master.component.css'
})
export class MasterComponent {

currentComponent: string = "Roles";


onCurrentTab(tabName: string){
this.currentComponent = tabName
}

}
