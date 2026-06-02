import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GettconfirmComponent } from './gettconfirm.component';

describe('GettconfirmComponent', () => {
  let component: GettconfirmComponent;
  let fixture: ComponentFixture<GettconfirmComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GettconfirmComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GettconfirmComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
