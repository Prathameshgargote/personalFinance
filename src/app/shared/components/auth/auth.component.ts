import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss']
})
export class AuthComponent implements OnInit {
  loginform!: FormGroup
  constructor(
    private route: Router,
    private _product:ProductService
  ) { }

  ngOnInit(): void {
    this.crateLoginform()
  }
  crateLoginform() {
    this.loginform = new FormGroup({
      username: new FormControl('', Validators.required),
      password: new FormControl('', Validators.required)
    })
  }

  onlogin() {
    console.log(this.loginform.value);
    let val: any = this.loginform.value
    let usercredentiol: any = {
      username: 'pratham',
      password: 'ZAQ!zaq1'
    }
    if (val.username === usercredentiol.username && val.password === usercredentiol.password) {
      console.log('success');
      this._product.navbarSub$.next(true)
      localStorage.setItem('token',`${usercredentiol.username}`)
      this.route.navigate(['dashboard'])
    } else {
      console.log('invalid credentials');
    }

  }

}
