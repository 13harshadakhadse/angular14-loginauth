import { Component, inject, OnInit } from '@angular/core';
import { APIRespModel, IDesignation } from '../../model/interface/role';
import { MasterService } from '../../service/master.service';

@Component({
  selector: 'app-dasignation',
  imports: [],
  templateUrl: './dasignation.component.html',
  styleUrl: './dasignation.component.css'
})
export class DasignationComponent implements OnInit {

  masterService = inject(MasterService)

  designationList: IDesignation[] = []
  isLoader: boolean = true;

  ngOnInit(): void {

    this.masterService.getDesignation().subscribe((resp: APIRespModel) => {
      this.designationList = resp.data
       this.isLoader =false
    })
  }


}
