import { Injectable } from '@angular/core';
import { Ipost, Ires } from '../modules/posts';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PostService {

  constructor() { }



  posts : Ipost[] = [
  {
    postId: 1,
    title: '10 Angular Interview Questions',
    content: 'Most frequently asked Angular interview questions for frontend developers.'
  },
  {
    postId: 2,
    title: 'Getting Started with TypeScript',
    content: 'Learn variables, interfaces, classes, and other TypeScript fundamentals.'
  },
  
  {
    postId: 9,
    title: 'Angular Signals',
    content: 'Manage application state with Angular Signals.'
  },
  {
    postId: 10,
    title: 'Lifecycle Hooks',
    content: 'Learn ngOnInit, ngOnChanges, ngOnDestroy, and more.'
  }
];

// fetch api call 
fetch(){
  return this.posts
}


//post api call 
Post(post:Ipost):Observable<Ires<Ipost>>{
  this.posts.unshift(post)

  return of({
    msg:`${post.title} is Created Successfully...`,
    data:post
  })
}


//edit api call
edit$ : Subject<Ipost> = new Subject()


//Updae api call
Update(Upost:Ipost) : Observable<Ires<Ipost>>{
  let uid = this.posts.findIndex(t => t.postId === Upost.postId)
  this.posts[uid]=Upost

  return of({
    msg:`${Upost.title} is Updated successfully...`,
    data:Upost
  })
}


// remove api call 
Remove(postid:number):Observable<Ires<Ipost>>{

  let rid = this.posts.findIndex(t => t.postId === postid)
  this.posts.splice(rid ,1 )

  return of({
    msg:`${postid} is Removed successfully...`,
    data:postid
  })
}
}
