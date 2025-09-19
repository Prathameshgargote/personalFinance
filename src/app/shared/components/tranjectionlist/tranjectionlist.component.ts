import { Component, OnInit } from '@angular/core';
import { FinanceService } from '../../services/finance.service';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { MatDialog } from '@angular/material/dialog';
import { ShowImgComponent } from '../show-img/show-img.component';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';

@Component({
  selector: 'app-tranjectionlist',
  templateUrl: './tranjectionlist.component.html',
  styleUrls: ['./tranjectionlist.component.scss']
})
export class TranjectionlistComponent implements OnInit {
  // displayedColumns: string[] = ['position', 'name', 'weight', 'symbol'];
  transectionArr: any[] = []
  constructor(
    private _finance: FinanceService,
    private _product: ProductService,
    private _route: Router,
    private _matdoilog: MatDialog
  ) {
    // this.transectionArr = this._finance.fetchAlldata()
    this._product.fetchAlldata().subscribe({
      next: (res => {
        this.transectionArr = res as any[]
      })
    })
  }

  ngOnInit(): void {

  }
  onView(img: string) {
    this._matdoilog.open(ShowImgComponent, {
      width: '80%',
      height: '80%',
      disableClose: true,
      data: img
    })
  }

  onEdit(data: any) {
    console.log(data);
    this._product.getdataById(data.id).subscribe(res => {
      this._finance.sendEditData(res)
      this._route.navigate([`${data.id}`])
    })
    // this._finance.sendEditData(data);

  }



  onDelete(data: any) {
    console.log(data);
    // this._finance.deletedata(data)
    this._finance.deletetrasection(data)
    let ref = this._matdoilog.open(GetconfirmComponent, {
      disableClose: true
    })
    ref.afterClosed().subscribe(r => {
      console.log(r);

      if (r) {
        console.log(r);
        this._product.deletdata(data).subscribe(res => {
          console.log(res);
        })
      }
    })

  }
}
