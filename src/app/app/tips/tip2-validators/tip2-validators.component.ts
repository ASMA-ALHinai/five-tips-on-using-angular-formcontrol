import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';

type CountryCode = 'OM' | 'AE' | 'SA' | 'EG';
type Country = { code: CountryCode; name: string; dial: string; flag: string };

@Component({
  selector: 'app-tip2-validators',
  standalone: true,
 imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './tip2-validators.component.html',
  styleUrl: './tip2-validators.component.css'
})
export class Tip2ValidatorsComponent {  countries: Country[] = [
    { code: 'OM', name: 'Oman',                  dial: '+968', flag: '🇴🇲' },
    { code: 'AE', name: 'United Arab Emirates',  dial: '+971', flag: '🇦🇪' },
    { code: 'SA', name: 'Saudi Arabia',          dial: '+966', flag: '🇸🇦' },
    { code: 'EG', name: 'Egypt',                 dial: '+20',  flag: '🇪🇬' },
  ];

  countryControl = new FormControl<string>('', {
    nonNullable: true,
    validators: [Validators.required],
  });

  get selected() {
    return this.countries.find(c => c.code === this.countryControl.value) ?? null;
  }

  // Utility to build badge classes (green for ON, gray for OFF; red for danger)
  badge(on: boolean, danger = false) {
    const base = 'inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium ring-1';
    if (on) {
      return danger
        ? `${base} bg-rose-50 text-rose-700 ring-rose-200`
        : `${base} bg-emerald-50 text-emerald-700 ring-emerald-200`;
    }
    return `${base} bg-slate-50 text-slate-600 ring-slate-200`;
  }

  // Quick actions
  markTouched()    { this.countryControl.markAsTouched(); }
  markUntouched()  { this.countryControl.markAsUntouched(); }
  markPristine()   { this.countryControl.markAsPristine(); }
  resetCountry()   { this.countryControl.reset(''); }
  set(code: CountryCode) { this.countryControl.setValue(code); }
  toggleDisabled() { this.countryControl.disabled ? this.countryControl.enable() : this.countryControl.disable(); }

  submit() {
    if (this.countryControl.valid) {
      const c = this.selected!;
      window.alert(`Selected: ${c.flag} ${c.name} (${c.code}) — ${c.dial}`);
    } else {
      this.countryControl.markAsTouched();
      window.alert('Please select a country.');
    }
  }
}
