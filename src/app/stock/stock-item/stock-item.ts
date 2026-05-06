import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
@Component({
  selector: 'app-stock-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stock-item.html',
  styleUrls: ['./stock-item.css']
})
export class StockItem {
  constructor(private router: Router) { }

  @Input() stock: any;

  @Output() delete = new EventEmitter<string>();
  @Output() update = new EventEmitter<any>();
  @Output() view = new EventEmitter<any>();

  toggleFavorite() {
    this.stock.favorite = !this.stock.favorite;
  }

  onDelete() {
    this.delete.emit(this.stock.code);
  }

  onEdit() {
    this.update.emit(this.stock);
  }

  onView() {
    this.router.navigate(['/stock', this.stock.code]);
  }
}