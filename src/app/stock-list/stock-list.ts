import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CreateStock } from '../stock/create-stock/create-stock';
import { StockItem } from '../stock/stock-item/stock-item';
import { StockService } from '../services/stock-service';
import { FormsModule } from '@angular/forms';




@Component({
  selector: 'app-stock-list',
  standalone: true,
  imports: [CommonModule, FormsModule, CreateStock, StockItem],
  templateUrl: './stock-list.html',
  styleUrls: ['./stock-list.css'],
})
export class StockList implements OnInit {

  stocks: any[] = [];
  keyword: string = '';

  selectedStock: any = null;
  editingStock: any = null;



  constructor(private stockService: StockService) { }

  ngOnInit() {
    this.loadStocks();
  }

  loadStocks() {
    this.stockService.getStocks().subscribe(data => {
      this.stocks = data;
    });
  }

  deleteStock(code: string) {
    this.stockService.deleteStock(code).subscribe(() => {
      this.loadStocks();
    });
  }

  search() {
    this.stockService.searchStock(this.keyword).subscribe(data => {
      this.stocks = data;
    });
  }

  openDetail(stock: any) {
    this.selectedStock = stock;
  }

  openEdit(stock: any) {
    this.editingStock = { ...stock };
  }

  saveEdit() {
    this.stockService.updateStock(this.editingStock).subscribe(() => {
      this.editingStock = null;
      this.loadStocks();
    });
  }
}
