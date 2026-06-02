import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-gettconfirm',
  templateUrl: './gettconfirm.component.html',
  styleUrls: ['./gettconfirm.component.scss']
})
export class GettconfirmComponent implements OnInit {
  data !: string

  constructor(private matref : MatDialogRef<GettconfirmComponent>,
    @Inject(MAT_DIALOG_DATA) msg : string
  ) { 

    this.data = msg

  }

  ngOnInit(): void {
  }


  onclosed(flag:boolean){
    this.matref.close(flag)
  }

}
