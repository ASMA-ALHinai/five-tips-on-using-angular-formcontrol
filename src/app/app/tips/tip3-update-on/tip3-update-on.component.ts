import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormControl, FormGroup, ReactiveFormsModule,
  Validators, AsyncValidatorFn
} from '@angular/forms';
import { map, timer } from 'rxjs';

@Component({
  selector: 'app-tip3-update-on',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './tip3-update-on.component.html',
  styleUrl: './tip3-update-on.component.css'
})
export class Tip3UpdateOnComponent {
  // 1) change: يحدث التحديث والتحقق فورًا
  emailChange = new FormControl<string>('', {
    nonNullable: true,
    validators: [Validators.required, Validators.email],
    updateOn: 'change'
  });

  // 2) blur: يؤجَّل حتى blur + AsyncValidator للتوضيح (اسم مستخدم محجوز)
  usernameBlur = new FormControl<string>('', {
    nonNullable: true,
    validators: [Validators.required, Validators.minLength(3)],
    asyncValidators: [this.fakeUniqueValidator()],
    updateOn: 'blur'
  });

  // 3) submit: نجعل المجموعة كلها تؤجِّل التحديث حتى الإرسال
  addressSubmit = new FormGroup(
    {
      city: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
      zip:  new FormControl<string>('', { nonNullable: true, validators: [Validators.required, Validators.minLength(4)] }),
    },
    { updateOn: 'submit' } // ← القيمة والتحقق يؤجلان حتى (ngSubmit)
  );

  // AsyncValidator تجريبي (يحاكي طلب للخادم)
  private fakeUniqueValidator(): AsyncValidatorFn {
    const taken = new Set(['admin', 'root', 'test']);
    return (control) => {
      const val = (control.value ?? '').toLowerCase();
      return timer(700).pipe(
        map(() => taken.has(val) ? { notUnique: true } : null)
      );
    };
  }

  submitAddress() {
    // هنا فقط، بعد الإرسال، تتحدث القيمة والتحقق
    if (this.addressSubmit.valid) {
      alert('Submitted address: ' + JSON.stringify(this.addressSubmit.value));
    } else {
      // اجعل الأخطاء تظهر للمستخدم
      this.addressSubmit.markAllAsTouched();
      alert('Please complete required fields.');
    }
  }

  // أدوات صغيرة للعرض
  statusChip(status: string) {
    const base = 'inline-flex items-center rounded-lg px-2 py-1 text-xs font-medium ring-1';
    switch (status) {
      case 'VALID':    return `${base} bg-emerald-50 text-emerald-700 ring-emerald-200`;
      case 'INVALID':  return `${base} bg-rose-50 text-rose-700 ring-rose-200`;
      case 'PENDING':  return `${base} bg-amber-50 text-amber-700 ring-amber-200`;
      case 'DISABLED': return `${base} bg-slate-50 text-slate-700 ring-slate-200`;
      default:         return `${base} bg-slate-50 text-slate-700 ring-slate-200`;
    }
  }
}
