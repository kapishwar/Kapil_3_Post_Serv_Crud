import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { PostService } from '../../services/post.service';
import { ExpostService } from '../../services/expost.service';
import { Ipost } from '../../modules/posts';

@Component({
  selector: 'app-post-form3',
  templateUrl: './post-form3.component.html',
  styleUrls: ['./post-form3.component.scss']
})
export class PostForm3Component implements OnInit {

  IsInEditMode : boolean = false

  @ViewChild('postform') postform !: NgForm

  constructor(private poserv:PostService,
    private expo : ExpostService
  ) { }

  ngOnInit(): void {
    this.onedit()
  }


  onSubmit(){
    if(this.postform.valid){
      let NewPost : Ipost = {
        ...this.postform.value,
        postId:this.expo.uid()
      }

      this.poserv.Post(NewPost)
      .subscribe({
        next:res=>{
          this.postform.reset()
          this.expo.OpenMatSnackBar(res.msg)
        },
        error:err=>{
          this.expo.OpenMatSnackBar(err)
        }
      })
    }
  }



  EditObj!:Ipost
  onedit(){
    this.poserv.edit$.subscribe({
      next:res=>{
        this.postform.form.patchValue(res)
        this.EditObj = res
        this.IsInEditMode = true
      },
      error:err=>{
        this.expo.OpenMatSnackBar(err)
      }
    })
  }
  
  onUpdate(){
    if(this.postform.valid){
      let Uobj :Ipost = {
        ...this.postform.value,
        postId:this.EditObj.postId
      }
      this.poserv.Update(Uobj)
      .subscribe({
        next:res=>{
          this.IsInEditMode = false 
          this.postform.reset()
          this.expo.OpenMatSnackBar(res.msg)
        },
        error:err=>{
          this.expo.OpenMatSnackBar(err)
        }
      })
    }
  }
}
