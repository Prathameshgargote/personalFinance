import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { FinanceService } from '../../services/finance.service';
import { ActivatedRoute, Router } from '@angular/router';
import { flatMap } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { ShowImgComponent } from '../show-img/show-img.component';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.scss']
})
export class FormComponent implements OnInit {
  Addfrom!: FormGroup
  Iseditmode: boolean = false
  trasectionInfo: any
  id: any
  imageUrl: string = '';       // user entered/pasted URL
  previewUrl: string | null = null;

  // If user pastes a URL
  onUrlChange() {
    this.previewUrl = this.imageUrl.trim() ? this.imageUrl : null;
  }
  constructor(
    private _finance: FinanceService,
    private _route: Router,
    private _activetroutr: ActivatedRoute,
    private _matdailog: MatDialog,
    private _prodcut: ProductService
  ) {

  }

  ngOnInit(): void {
    this.createform()
    this.patchform()
  }

  patchform() {
    this.id = this._activetroutr.snapshot.paramMap.get('id');
    console.log(this.id);
    if (this.id) {
      this.Iseditmode = true;
      this._prodcut.getdataById(this.id).subscribe(res => {
        console.log(res);
        if (res) {
          this.trasectionInfo = res;
          this.Addfrom.patchValue(this.trasectionInfo);
        }
      })
      // const data = this._finance.fetchById(this.id);
      // if (data) {
      //   this.trasectionInfo = data;
      //   this.Addfrom.patchValue(this.trasectionInfo);
      // }
    }
  }


  createform() {
    this.Addfrom = new FormGroup({
      date: new FormControl('', Validators.required),
      category: new FormControl('', Validators.required),
      amount: new FormControl('', Validators.required),
      description: new FormControl('', Validators.required),
      image: new FormControl('', Validators.required)
    })
  }
  onAddIncome() {

    if (this.Addfrom.valid) {
      if (this.Iseditmode) {
        //update
        let updateval = { ...this.Addfrom.value, id: this.id }
        // this._finance.updatetrensection(updateval)
        this._prodcut.UpdateData(updateval).subscribe(
          res => {
            console.log(res);
            this._route.navigate(['dashboard'])
          }
        )

      } else {
        console.log(this.Addfrom.value);
        let val = { ...this.Addfrom.value, id: this._finance.generateuuid() }
        console.log(val);

        this._finance.AddAmount(val)
        this._prodcut.Adddata(val).subscribe(res => {
          console.log(res);
          this._route.navigate(['dashboard'])

        })
      }

    }

  }

  removeImage() {
    this.Addfrom.get('image')?.reset()
  }

  openPreview() {
    let imgurl = this.Addfrom.get('image')?.value
    let matdailogref = this._matdailog.open(ShowImgComponent, {
      width: '80%',
      height: '80%',
      data: imgurl,
      disableClose: true
    })
  }

}
