import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class HttpService {

  private url = 'http://localhost:3000/stocks';

  constructor(private http: HttpClient) { }

  getStocks() {
    return this.http.get<any[]>(this.url);
  }

  addStock(stock: any) {
    return this.http.post(this.url, stock);
  }

  updateStock(stock: any) {
    return this.http.put(`${this.url}/${stock.id}`, stock);
  }

  deleteStock(id: number) {
    return this.http.delete(`${this.url}/${id}`);
  }

  searchStock(keyword: string) {
    return this.http.get<any[]>(`${this.url}?q=${keyword}`);
  }
}