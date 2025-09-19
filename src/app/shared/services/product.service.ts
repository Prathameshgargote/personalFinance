import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  navbarSub$: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false)
  BASE_URL = 'http://localhost:3000/transactions'
  constructor(
    private Http: HttpClient
  ) { }

  fetchAlldata() {
    return this.Http.get(this.BASE_URL)
  }

  getdataById(id: any) {
    return this.Http.get(`${this.BASE_URL}/${id}`)
  }

  UpdateData(data: any) {
    return this.Http.patch(`${this.BASE_URL}/${data.id}`, data)
  }
  Adddata(data: any) {
    return this.Http.post(this.BASE_URL, data)
  }
  deletdata(data: any) {
    return this.Http.delete(`${this.BASE_URL}/${data.id}`)
  }
}
