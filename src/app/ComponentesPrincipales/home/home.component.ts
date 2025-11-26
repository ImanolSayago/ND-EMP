import { Component, inject, OnInit } from '@angular/core';
import { NavComponent } from '../nav/nav.component';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FooterComponent } from '../footer/footer.component';
import { Router } from '@angular/router';
import { Mail } from '../../Interfaces/Mail';
import { MailService } from '../../services/mail.service';

@Component({
  selector: 'app-home',
  imports: [NavComponent, ReactiveFormsModule, FooterComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit {
  fb = inject(FormBuilder);
  rutas = inject(Router);
  servicioGmail = inject(MailService);

  formulario = this.fb.nonNullable.group({
    nombre: ['', Validators.required],
    numero: ['', Validators.required],
    motivo: ['', Validators.required],
    mensaje: ['', Validators.required],
  });

  mail: Mail = {
    nombre: '',
    numero: '',
    motivo: '',
    mensaje: '',
  };

  onSubmit() {
    this.mail.nombre = this.formulario.value.nombre ?? '';
    this.mail.numero = this.formulario.value.numero ?? '';
    this.mail.motivo = this.formulario.value.motivo ?? '';
    this.mail.mensaje = this.formulario.value.mensaje ?? '';

    this.servicioGmail.enviarGmail(this.mail).subscribe({
      next: (enviado: boolean) => {
        if (enviado) {
          alert('Correo enviado de forma exitosa');
        } else {
          alert('Hubo un problema al enviar el correo');
        }
      },
      error: (err: Error) => {
        alert('No se pudo enviar el mensaje');
        console.log(err.message);
      },
    });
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

  irLanding() {
    this.rutas.navigate(['landing']);
  }

  irSitio() {
    this.rutas.navigate(['sitio']);
  }

  irEcommerce() {
    this.rutas.navigate(['ecommerce']);
  }
}
