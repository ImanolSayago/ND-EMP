import { Component } from '@angular/core';
import { FooterComponent } from "../footer/footer.component";
import { NavComponent } from "../nav/nav.component";

@Component({
  selector: 'app-e-commerce-info',
  imports: [FooterComponent, NavComponent],
  templateUrl: './e-commerce-info.component.html',
  styleUrl: './e-commerce-info.component.css'
})
export class ECommerceInfoComponent {

}
