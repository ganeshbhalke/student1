import { inject, Injectable } from '@angular/core';
import { UidService } from './uid.service';
import { Istd } from '../modules/std';
import { Observable,of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StudentService {


    private serviceId= inject(UidService)
  private n= inject (UidService)
  constructor() { }

stdArr:Array<Istd> = [
    {
    name: 'Priya Sahu',
    email: 'sahu@example.com',
    course: 'FullStack',
    price: 60000,
    stdId:this.serviceId.uuid()
        
    },
    {
    name: 'ganesh bhalke',
    email: 'gana@gmail.com',
    course: 'MEAN Stack development',
    price: 100000,
    stdId:this.serviceId.uuid()
        
    },
    {
    name: 'shrinivas biradar',
    email: 'sb@gamil.com',
    course: 'FullStack',
    price: 60000,
    stdId:this.serviceId.uuid()
        
    }
  ]

  editstd$=new Subject<Istd>()

  featchAllStd():Observable<Istd[]>{
    return of(this.stdArr)
  }

  createPost(stdobj:Istd){
    this.stdArr.unshift(stdobj)
  }


UpdatePost(stdobj:Istd){
  let getIdex=this.stdArr.findIndex(n =>n.stdId === stdobj.stdId)
  this.stdArr[getIdex]=stdobj
}

Delete(std:Istd){
  let getIndex=this.stdArr.findIndex(n =>n.stdId === std.stdId)
  this.stdArr.splice(getIndex,1)
}

}
