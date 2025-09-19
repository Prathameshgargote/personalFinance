import { Component, OnInit } from '@angular/core';
import { FinanceService } from '../../services/finance.service';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-summarycard',
  templateUrl: './summarycard.component.html',
  styleUrls: ['./summarycard.component.scss']
})
export class SummarycardComponent implements OnInit {
  tracsectionArr: any[] = []
  totalIncome = ''
  totalexpense = ''
  totalamount= ''
  constructor(
    private _finance: FinanceService,
    private _product: ProductService
  ) { }

  ngOnInit(): void {
    // this.tracsectionArr = this._finance.fetchAlldata()
    this._product.fetchAlldata().subscribe(res => {
      this.tracsectionArr = res as any[]
      this.getTotalIncome(this.tracsectionArr)
      this.getTotalExpense(this.tracsectionArr)
      this.getBalance(this.tracsectionArr)

    })
    // this.totalexpense = this.getTotalExpense(this.tracsectionArr)
    // this.totalamount = this.getBalance(this.tracsectionArr)
  }


  getTotalIncome(data: any[]): number {
    const total = data
      .filter(t => t.category === 'Income')
      .reduce((sum, t) => sum + t.amount, 0);
    this.totalIncome = total.toString();
    return total;
  }

  getTotalExpense(data: any[]): number {
    const total = data
      .filter(t => t.category === 'Expense')
      .reduce((sum, t) => sum + t.amount, 0);
    this.totalexpense = total.toString();
    return total;
  }

  getBalance(data: any[]) {
    const balance = this.getTotalIncome(data) - this.getTotalExpense(data);
    this.totalamount = balance.toString();
  }
}
