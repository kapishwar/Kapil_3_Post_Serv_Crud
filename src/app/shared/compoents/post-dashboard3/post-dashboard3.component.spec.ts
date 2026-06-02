import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostDashboard3Component } from './post-dashboard3.component';

describe('PostDashboard3Component', () => {
  let component: PostDashboard3Component;
  let fixture: ComponentFixture<PostDashboard3Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PostDashboard3Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostDashboard3Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
