import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { StudentService } from '../../service/student.service';
import { UidService } from '../../service/uid.service';
import { SnackbarService } from '../../service/snackbar.service';
import { Istd } from '../../modules/std';

@Component({
  selector: 'app-std-from',
  templateUrl: './std-from.component.html',
  styleUrls: ['./std-from.component.scss']
})
export class StdFromComponent implements OnInit {

  @ViewChild('stdform') stdForm!: NgForm;

  isInEditMode: boolean = false;

  private snck = inject(SnackbarService);
  private n = inject(StudentService);
  private std = inject(UidService);
  editId!: number;

  constructor() { }

  ngOnInit(): void {

    this.n.editstd$.subscribe((res:Istd)=>{
      this.isInEditMode=true;
      this.editId=res.stdId;

       this.stdForm.setValue({
      name:res.name,
      email:res.email,
      course:res.course,
      price:res.price
      
    })
    })

   
  }

  onSubmit() {

    if (!this.stdForm) {
      return;
    }

    if (this.stdForm.valid) {

      const formvalue = this.stdForm.value;

      let newobj: Istd = {
        name: formvalue.name,
        email: formvalue.email,
        course: formvalue.course,
        price: formvalue.price,
        stdId: this.std.uuid()
      }

      this.n.createPost(newobj);

      this.snck.openSnackBar(
        `The New Student with id ${newobj.stdId} Added Successfully!!`
      );

      console.log(newobj);

      this.stdForm.reset();

    }

  }

  onUpdate(){
    if(!this.stdForm.valid)return;

    const updateobj={
      ...this.stdForm.value,
      stdId:this.editId
    }

    this.n.UpdatePost(updateobj)
    console.log(updateobj);
    this.isInEditMode=false;
    this.snck.openSnackBar(`Updated  Student With Id ${updateobj.stdId} Successfully!!`)
    this.stdForm.reset()
    
  }

}