import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, ElementRef, inject, OnInit, ViewChild,  } from '@angular/core';
import { FormsModule, PatternValidator, Validators } from '@angular/forms';

@Component({
  selector: 'app-employee-data',
  standalone: true,
  imports: [CommonModule,FormsModule, HttpClientModule],
  templateUrl: './employee-data.component.html',
  styleUrl: './employee-data.component.css'
})
export class EmployeeDataComponent implements OnInit{

  @ViewChild('empModal') empModal : ElementRef | undefined
  employeesList:any [] = [];

  employeeobj : any =
    {
     "id":0, 
    "firstName": "" ,
    "lastName": "",
    "gender": "",
    "email": "",
    "mobile": ""
  }
  

  http = inject(HttpClient);

  ngOnInit(): void {
      this.GetAllEmployees();
  }



  openModal() {
    if(this.empModal){
      this.empModal.nativeElement.style.display = 'block';
    }

  }

    closeModal() {
    if(this.empModal){
      this.empModal.nativeElement.style.display = 'none';
    }

  }


  GetAllEmployees() {
    this.http.get("https://localhost:7024/api/EmployeeMaster").subscribe((res : any)=>{
      this.employeesList = res;
    })
  }

  onSave(){
    this.http.post("https://localhost:7024/api/EmployeeMaster", this.employeeobj ).subscribe((res : any)=>{
      this.GetAllEmployees();
      
      this.closeModal();
      
    })
    
  }



  OnUpdate() {
  this.http.put("https://localhost:7024/api/EmployeeMaster/" + this.employeeobj.id, this.employeeobj)
    .subscribe((res: any) => {
      this.GetAllEmployees();
      this.closeModal();
    });
  }

  EditEmployee(data : any){
    this.openModal();
    this.employeeobj = data
  }




  OnDelete(data:any){
    this.http.delete("https://localhost:7024/api/EmployeeMaster/"+data.id).subscribe((res : any)=>{
      this.GetAllEmployees();

    })
  }




}
