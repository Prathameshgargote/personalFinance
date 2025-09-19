import { inject, Inject, Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { ProductService } from '../services/product.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  private _product = inject(ProductService)
  private _Router = inject(Router)

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    // token=
    if (localStorage.getItem('token')) {
      this._product.navbarSub$.next(true)
      return true
    } else {
     return this._Router.createUrlTree([''])
    }

  }

}
