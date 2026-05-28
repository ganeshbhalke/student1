import { Component,OnInit,inject} from '@angular/core';
import { Istd } from '../../modules/std';
import { StudentService } from '../../service/student.service';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-std-table',
  templateUrl: './std-table.component.html',
  styleUrls: ['./std-table.component.scss']
})
export class StdTableComponent implements OnInit {
  stdArr: Array<Istd>=[]

private _snackbar= inject(SnackbarService)
  private Serivece= inject(StudentService)
  constructor() { }

  ngOnInit(): void {
    this.Serivece.featchAllStd().subscribe({
    next: res => {
      this.stdArr = res
    },

    error:err => {
      err = "somthing went wrong fetchthing data"
    }

  })
  }

onEdit(stdobj:Istd){
    this.Serivece.editstd$.next(stdobj)
}

onRemove(std:Istd){
  // this.Serivece.Delete(std)
  // this._snackbar.openSnackBar(`The Student Removed With Id ${std.stdId} Successfully!!`)

  let getpassword=prompt("Enter your PassWord");

  if(getpassword === '932291'){
      this.Serivece.Delete(std)

  }else{
    alert('plz invalid password try again')
  }
    this._snackbar.openSnackBar(`The Student Removed With Id ${std.stdId} Successfully!!`)

}

}
