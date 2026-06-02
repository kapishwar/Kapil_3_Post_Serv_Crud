import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostForm3Component } from './post-form3.component';

describe('PostForm3Component', () => {
  let component: PostForm3Component;
  let fixture: ComponentFixture<PostForm3Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PostForm3Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostForm3Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
