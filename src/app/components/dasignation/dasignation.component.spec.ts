import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DasignationComponent } from './dasignation.component';

describe('DasignationComponent', () => {
  let component: DasignationComponent;
  let fixture: ComponentFixture<DasignationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DasignationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DasignationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
