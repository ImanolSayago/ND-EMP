import { Component } from '@angular/core';
import { NavComponent } from '../nav/nav.component';
import { FooterComponent } from '../footer/footer.component';
import { Router, NavigationEnd, Event } from '@angular/router';
import { ViewportScroller } from '@angular/common';

@Component({
  selector: 'app-landing-info',
  imports: [NavComponent, FooterComponent],
  templateUrl: './landing-info.component.html',
  styleUrl: './landing-info.component.css',
})
export class LandingInfoComponent {
  constructor(
    private router: Router,
    private viewportScroller: ViewportScroller
  ) {
    this.router.events.subscribe((event: Event) => {
      if (event instanceof NavigationEnd) {
        this.viewportScroller.scrollToPosition([0, 0]);
      }
    });
  }
}
