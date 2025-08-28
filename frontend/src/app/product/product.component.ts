import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [FormsModule, NgFor],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent {
  amount: number | null = null;
  tenure: number | null = null;
  productType: string = '';
  tenures = Array.from({ length: 20 }, (_, i) => i + 1);
  productTypes = ['Monthly', 'Annually'];

  onSubmit() {
    alert(`Product Info Submitted:\nAmount: ${this.amount}\nTenure: ${this.tenure}\nProduct Type: ${this.productType}`);
  }
}
