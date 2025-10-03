import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class EnderecoService {
  private viacepUrl = 'https://viacep.com.br/ws';

  constructor(private http: HttpClient) {}

  buscarPorCep(cep: string): Observable<any> {
    const clean = cep.replace(/\D/g, '');
    return this.http.get(`${this.viacepUrl}/${clean}/json/`);
  }
}
