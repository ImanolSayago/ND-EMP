import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ECommerceInfoComponent } from './e-commerce-info.component';

describe('ECommerceInfoComponent', () => {
  let component: ECommerceInfoComponent;
  let fixture: ComponentFixture<ECommerceInfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ECommerceInfoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ECommerceInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
