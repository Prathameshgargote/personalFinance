import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {

  constructor(
    private _router: Router,
    private _product:ProductService
  ) { }

  ngOnInit(): void {
  }

  toggleSidenav() {

  }

  logout() {
    localStorage.removeItem('token')
    this._product.navbarSub$.next(false)
    this._router.navigate([''])
  }
}
