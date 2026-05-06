import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-create-stock-reactive',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './create-stock-reactive.html',
  styleUrls: ['./create-stock-reactive.css']
})
export class CreateStockReactive {
   stockForm: FormGroup;
    constructor(private fb: FormBuilder) {

    this.stockForm = this.fb.group({
      name: ['', Validators.required],
      code: ['', Validators.required],
      price: [0, Validators.required],
      previousPrice: [0]
    });

  }

  submitForm() {
    console.log(this.stockForm.value);
  }
}
