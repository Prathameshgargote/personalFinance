import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { MatDialog } from '@angular/material/dialog';
import { ShowImgComponent } from '../show-img/show-img.component';

@Component({
  selector: 'app-filter',
  templateUrl: './filter.component.html',
  styleUrls: ['./filter.component.scss']
})
export class FilterComponent implements OnInit {
  filterForm!: FormGroup;
  allTransactions: any[] = [];
  filteredTransactions: any[] = [];

  constructor(
    private fb: FormBuilder,
    private _product: ProductService,
    private _matdailog: MatDialog
  ) { }

  ngOnInit() {
    this.createForm();
    this.fetchAlldata();

  }

  createForm() {
    this.filterForm = this.fb.group({
      fromDate: ['', Validators.required],
      toDate: ['', Validators.required]
    });
  }

  fetchAlldata() {
    this._product.fetchAlldata().subscribe(res => {
      this.allTransactions = res as any[];
      this.filteredTransactions = [...this.allTransactions]; // initialize
      console.log(this.allTransactions);

    });
  }
  onFilter() {
    if (this.filterForm.invalid) return;

    const { fromDate, toDate } = this.filterForm.value;

    if (new Date(fromDate) > new Date(toDate)) {
      alert('⚠️ From Date cannot be greater than To Date');
      return;
    }

    this.filteredTransactions = this.allTransactions.filter(tx => {
      const txDate = new Date(tx.date);  // string → Date
      return txDate >= new Date(fromDate) && txDate <= new Date(toDate);
    });

    console.log("Filtered:", this.filteredTransactions);
  }

  onView(image: string) {
    this._matdailog.open(ShowImgComponent, {
      width: '80%',
      height: '80%',
      data: image,
      disableClose: true
    })
  }

}
