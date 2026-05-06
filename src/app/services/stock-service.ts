import { Injectable } from '@angular/core';
import { HttpService } from './http-service';
import { switchMap } from 'rxjs/operators';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class StockService {

  constructor(private httpService: HttpService) { }

  getStocks() {
    return this.httpService.getStocks();
  }

  addStock(stock: any) {
    return this.httpService.addStock(stock);
  }

  deleteStock(code: string) {
    return this.httpService.getStocks().pipe(
      switchMap((stocks: any[]) => {
        const found = stocks.find((s: any) => s.code === code);
        return this.httpService.deleteStock(found.id);
      })
    );
  }

  updateStock(stock: any) {
    return this.httpService.updateStock(stock);
  }

  searchStock(keyword: string) {
    return this.httpService.getStocks().pipe(
      map(stocks => stocks.filter(s =>
        s.name.toLowerCase().includes(keyword.toLowerCase())
      ))
    );
  }
}