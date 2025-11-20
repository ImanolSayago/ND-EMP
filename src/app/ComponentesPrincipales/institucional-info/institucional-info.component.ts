import { Component, inject } from '@angular/core';
import { NavComponent } from "../nav/nav.component";
import { FooterComponent } from "../footer/footer.component";
import { Router } from '@angular/router';

@Component({
  selector: 'app-institucional-info',
  imports: [NavComponent, FooterComponent],
  templateUrl: './institucional-info.component.html',
  styleUrl: './institucional-info.component.css'
})
export class InstitucionalInfoComponent {
 
}
