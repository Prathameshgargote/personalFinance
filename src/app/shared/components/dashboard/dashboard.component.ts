import { Component, OnInit } from '@angular/core';
import { FinanceService } from '../../services/finance.service';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {


  transectionArr: any[]= []
  constructor(
    private finance: FinanceService,
    private product: ProductService
  ) { }

  ngOnInit(): void {

    // this.transectionArr = this.finance.fetchAlldata()

    this.product.fetchAlldata().subscribe(
      res => {
        console.log(res);
         this.transectionArr=res as any[]
      }
    )
  }



}
