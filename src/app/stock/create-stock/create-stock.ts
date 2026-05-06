import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StockService } from '../../services/stock-service';


@Component({
  selector: 'app-create-stock',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './create-stock.html',
  styleUrls: ['./create-stock.css']
})
export class CreateStock {
  stock = {
    name: '',
    code: '',
    price: 0,
    previousPrice: 0,
    exchange: 'NASDAQ',
    favorite: false,
    image: ''
  };

  exchanges = ['NASDAQ', 'NYSE', 'HNX'];

  isConfirmed = false;

  constructor(private stockService: StockService) { }

  createStock() {
    // 👉 nếu chưa có image thì auto lấy logo theo code
    if (!this.stock.image) {
      this.stock.image = `https://logo.clearbit.com/${this.stock.code}.com`;
    }

    this.isConfirmed = true;
    this.stockService.addStock({ ...this.stock }).subscribe();

    // reset form
    this.stock = {
      name: '',
      code: '',
      price: 0,
      previousPrice: 0,
      exchange: 'NASDAQ',
      favorite: false,
      image: ''
    };
  }
}