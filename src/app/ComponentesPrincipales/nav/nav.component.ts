import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { NgModel } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-nav',
  imports: [CommonModule],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.css'
})
export class NavComponent {
 rutas = inject(Router);
 
  isMenuOpen = false;
 

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }


  
}
