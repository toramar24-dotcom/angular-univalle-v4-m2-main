import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import User from '../pages/user/user';
import { Computadoras } from '../interfaces/computadoras.interface';

@Injectable({
  providedIn: 'root'
})
export class UsuariosService {

  private httprequest = inject(HttpClient); 
  public url: string = 'http://localhost:3000/computadoras'

  getComputadoras(): Observable<Computadoras[]> {
    return this.httprequest.get<Computadoras[]>(this.url);
  }

  getComputadorasById(id: number): Observable<Computadoras> {
    return this.httprequest.get<Computadoras>(`${this.url}/${id}`);
  }

  createComputadoras(Computadoras: Omit<Computadoras, 'id'>): Observable<Computadoras> {
    return this.httprequest.post<Computadoras>(this.url, Computadoras);
  }

  updateComputadoras(id: number, Computadoras: Omit<Computadoras, 'id'>): Observable<Computadoras> {
    return this.httprequest.put<Computadoras>(`${this.url}/${id}`, Computadoras);
  }

  deleteComputadoras(id: number): Observable<void> {
    return this.httprequest.delete<void>(`${this.url}/${id}`);
  }



  
}
