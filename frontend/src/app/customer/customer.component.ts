import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-customer',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './customer.component.html',
  styleUrl: './customer.component.css'
})
export class CustomerComponent {
  firstName = '';
  lastName = '';
  gender = '';
  dob: string = '';
  smoking = '';

  onSubmit() {
    alert(`Customer Info Submitted:\nFirst Name: ${this.firstName}\nLast Name: ${this.lastName}\nGender: ${this.gender}\nDOB: ${this.dob}\nSmoking: ${this.smoking}`);
  }
}
