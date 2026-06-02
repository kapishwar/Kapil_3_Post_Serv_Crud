import { Component, Input, OnInit } from '@angular/core';
import { Ipost } from '../../modules/posts';
import { PostService } from '../../services/post.service';
import { ExpostService } from '../../services/expost.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GettconfirmComponent } from '../gettconfirm/gettconfirm.component';

@Component({
  selector: 'app-post-card3',
  templateUrl: './post-card3.component.html',
  styleUrls: ['./post-card3.component.scss']
})
export class PostCard3Component implements OnInit {

  @Input() Post !: Ipost

  constructor(private poserv : PostService,
    private expo : ExpostService,
    private matdialog : MatDialog
  ) { }

  ngOnInit(): void {
  }


  onRemove(postid : number){
   


    let config = new MatDialogConfig()
    config.width= '400px'
    config.disableClose=true
    config.data=`Are you sure to remove this ${postid} post`

    let mat = this.matdialog.open(GettconfirmComponent,config)

    mat.afterClosed().subscribe(iscon =>{
      if(iscon === true){
         this.poserv.Remove(postid)
    .subscribe({
      next:res=>{
        this.expo.OpenMatSnackBar(res.msg)
      },
      error:err=>{
        this.expo.OpenMatSnackBar(err)
      }
    })
      }
    })
  }


  onEdit(post:Ipost){
    this.poserv.edit$.next(post)
  }

}
