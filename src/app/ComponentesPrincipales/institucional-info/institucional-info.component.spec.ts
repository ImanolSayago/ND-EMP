import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InstitucionalInfoComponent } from './institucional-info.component';

describe('InstitucionalInfoComponent', () => {
  let component: InstitucionalInfoComponent;
  let fixture: ComponentFixture<InstitucionalInfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InstitucionalInfoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InstitucionalInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
