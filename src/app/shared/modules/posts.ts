
export interface Ipost {
      postId: number;
    title: string;
    content: string;
}

export interface Ires<T> {
    msg : string ;
     data : T|number
}