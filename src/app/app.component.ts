import { Component, OnInit } from '@angular/core';
import { ProductService } from './shared/services/product.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'personalFinance';
  isnavbarshow!: boolean
  constructor(
    private _product: ProductService
  ) {

  }
  ngOnInit(): void {
    this._product.navbarSub$.subscribe(res => {
      this.isnavbarshow = res
    })
  }
}
