import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-show-img',
  templateUrl: './show-img.component.html',
  styleUrls: ['./show-img.component.scss']
})
export class ShowImgComponent implements OnInit {
  imgurl: string = ''
  constructor(
    private _matdailogref: MatDialogRef<ShowImgComponent>,
    @Inject(MAT_DIALOG_DATA) public img: string
  ) {
    this.imgurl = img
  }

  ngOnInit(): void {
  }

OnClose(){
  this._matdailogref.close()
}
}
