import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-tip1-basic-control',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './tip1-basic-control.component.html',
  styleUrl: './tip1-basic-control.component.css'
})
export class Tip1BasicControlComponent {
  countryControl = new FormControl('OM', {
    validators: [Validators.required],
  });

  phoneCode: string = '+968';

  constructor() {
    this.countryControl.valueChanges.subscribe(value => {
      switch (value) {
        case 'OM': this.phoneCode = '+968'; break;
        case 'AE': this.phoneCode = '+971'; break;
        case 'SA': this.phoneCode = '+966'; break;
        case 'EG': this.phoneCode = '+20'; break;
        default: this.phoneCode = '';
      }
    });
  }

  onSubmit() {
    console.log('[onSubmit] ngSubmit fired');
    if (this.countryControl.valid) {
      window.alert('Selected country: ' + this.countryControl.value);
    } else {
      this.countryControl.markAsTouched();
      window.alert('Please select a country!');
    }
  }

}
