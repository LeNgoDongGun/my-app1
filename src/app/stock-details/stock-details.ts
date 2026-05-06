import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { StockService } from '../services/stock-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-stock-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stock-details.html'
})
export class StockDetails implements OnInit {

  stock: any;

  constructor(
    private route: ActivatedRoute,
    private stockService: StockService
  ) { }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const code = params.get('code');

      this.stockService.getStocks().subscribe(data => {
        this.stock = data.find(s => s.code === code);
      });
    });
  }
}