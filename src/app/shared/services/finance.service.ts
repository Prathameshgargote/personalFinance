import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FinanceService {
  transactions: Array<any> = [
    { id: '1', date: '2025-09-01', category: 'Income', amount: 15000, description: 'Salary Credit' },
    { id: '2', date: '2025-09-02', category: 'Expense', amount: 1200, description: 'Groceries' },
    { id: '3', date: '2025-09-03', category: 'Expense', amount: 500, description: 'Transport' },
    { id: '4', date: '2025-09-04', category: 'Income', amount: 2000, description: 'Freelance Project' },
    { id: '5', date: '2025-09-05', category: 'Expense', amount: 800, description: 'Electricity Bill' },
    { id: '6', date: '2025-09-06', category: 'Expense', amount: 1500, description: 'Shopping' },
    { id: '7', date: '2025-09-07', category: 'Income', amount: 3000, description: 'Bonus' },
    { id: '8', date: '2025-09-08', category: 'Expense', amount: 400, description: 'Coffee & Snacks' },
    { id: '9', date: '2025-09-09', category: 'Expense', amount: 2500, description: 'Rent Payment' },
    { id: '10', date: '2025-09-10', category: 'Income', amount: 1000, description: 'Refund from Store' }
  ];

  // EditSub$ = new Subject<any>();
  EditSub = new BehaviorSubject<any>(null);
  EditSub$ = this.EditSub.asObservable();
  deleteSub = new BehaviorSubject<any>(null);
  deleteSub$ = this.deleteSub.asObservable();
  constructor() { }

  sendEditData(data: any) {
    this.EditSub.next(data);
  }

  deletedata(data: any) {
    this.deleteSub.next(data)
  }

  fetchAlldata() {
    return this.transactions
  }

  AddAmount(tra: any) {
    return this.transactions.unshift(tra)
  }
  generateuuid() {
    return "10000000-1000-4000-8000-100000000000".replace(/[018]/g, c =>
      (+c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> +c / 4).toString(16)
    );
  }
  fetchById(id: string) {
    return this.transactions.find(item => item.id === id);
  }
  updatetrensection(data: any) {
    let index = this.transactions.findIndex(item => item.id === data.id)
    this.transactions[index] = data
  }
  deletetrasection(data: any) {
    let index = this.transactions.findIndex(item => item.id === data.id)
    this.transactions.splice(index, 1)
  }

}
