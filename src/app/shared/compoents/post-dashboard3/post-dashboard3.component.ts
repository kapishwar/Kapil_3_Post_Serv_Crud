import { Component, OnInit } from '@angular/core';
import { PostService } from '../../services/post.service';
import { Ipost } from '../../modules/posts';

@Component({
  selector: 'app-post-dashboard3',
  templateUrl: './post-dashboard3.component.html',
  styleUrls: ['./post-dashboard3.component.scss']
})
export class PostDashboard3Component implements OnInit {

  constructor(private poserv : PostService) { }

  ngOnInit(): void {
    this.fetchdata()
  }

  postArr !: Ipost[]

  fetchdata (){
    this.postArr =  this.poserv.fetch()
  }


  onTrack(index : number , post : Ipost){
    return post.postId
  }

}
