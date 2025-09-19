import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TranjectionlistComponent } from './tranjectionlist.component';

describe('TranjectionlistComponent', () => {
  let component: TranjectionlistComponent;
  let fixture: ComponentFixture<TranjectionlistComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TranjectionlistComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TranjectionlistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
