import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  private contactUrl = 'https://grive-backend.onrender.com/api/contact';
  private recrutementUrl = 'https://grive-backend.onrender.com/api/recrutement';

  constructor(private http: HttpClient) {}

  envoyerFormulaire(data: FormData): Observable<any> {
    return this.http.post(this.contactUrl, data);
  }

  envoyerCandidature(data: FormData): Observable<any> {
    return this.http.post(this.recrutementUrl, data);
  }
}