import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Mail } from '../Interfaces/Mail';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MailService {
  api = 'http://localhost:8080/api/mail';
  http = inject(HttpClient);

  enviarGmail(mail: Mail): Observable<boolean> {
    const url = `${this.api}/enviar`;
    return this.http.post<boolean>(url, mail);
  }
}
