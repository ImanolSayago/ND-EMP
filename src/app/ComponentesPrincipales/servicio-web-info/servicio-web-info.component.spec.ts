import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServicioWebInfoComponent } from './servicio-web-info.component';

describe('ServicioWebInfoComponent', () => {
  let component: ServicioWebInfoComponent;
  let fixture: ComponentFixture<ServicioWebInfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServicioWebInfoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServicioWebInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
