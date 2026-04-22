import { inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Word } from '../models/word.model';

@Injectable({ providedIn: 'root' })
export class WordService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl + '/words';

  getAll() {
    return this.http.get<Word[]>(this.apiUrl);
  }

  create(text: string, selected: boolean) {
    return this.http.post<Word>(this.apiUrl, { text, selected });
  }

  delete(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  update(id: number, text: string, selected: boolean) {
    return this.http.put<Word>(`${this.apiUrl}/${id}`, { text, selected });
  }

  updateSelection(id: number, selected: boolean) {
    return this.http.put(`${this.apiUrl}/${id}/select?selected=${selected}`, {});
  }
}