import { Component, inject, OnInit } from '@angular/core';
import { NavComponent } from "../nav/nav.component";
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FooterComponent } from "../footer/footer.component";

@Component({
  selector: 'app-home',
  imports: [NavComponent, ReactiveFormsModule, FooterComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {

  fb = inject(FormBuilder)

  formulario = this.fb.nonNullable.group({
    nombre:["",Validators.required],
    numero:["",Validators.required],
    motivo:["",Validators.required],
    mensaje:["",Validators.required]
  })

  onSubmit()
  {
    
  }

   textoCompleto = 'Impulsa tu negocio con soluciones de programación a medida';
  textoActual = '';
  velocidad = 50; // milisegundos por letra

  ngOnInit(): void {
    this.escribirTexto(0);
  }

  escribirTexto(index: number): void {
    if (index < this.textoCompleto.length) {
      this.textoActual += this.textoCompleto.charAt(index);
      setTimeout(() => this.escribirTexto(index + 1), this.velocidad);
    }
  }

  
}
