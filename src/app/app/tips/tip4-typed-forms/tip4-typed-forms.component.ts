import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

type CountryCode = 'OM' | 'AE' | 'SA' | 'EG';

@Component({
  selector: 'app-tip4-typed-forms',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './tip4-typed-forms.component.html',
  styleUrl: './tip4-typed-forms.component.css'
})
export class Tip4TypedFormsComponent {
  nameNullable = new FormControl<string | null>(null, {
    validators: [Validators.minLength(2)],
  });

  // 2) تحكّم nonNullable: reset() ← يعيد 'Alice' بدل التفريغ
  nameNonNullable = new FormControl<string>('', {
    nonNullable: true,
    validators: [Validators.minLength(2)],
  });

  // 3) مثال واقعي: نموذج "تعديل ملف شخصي" يعيد القيم الأصلية عند reset()
  readonly INITIAL_PROFILE = {
    name: 'Omar',
    email: 'omar@example.com',
    country: 'OM' as CountryCode,
  };

  profile = new FormGroup({
    name: new FormControl<string>(this.INITIAL_PROFILE.name, { nonNullable: true, validators: [Validators.required] }),
    email: new FormControl<string>(this.INITIAL_PROFILE.email, { nonNullable: true, validators: [Validators.required, Validators.email] }),
    country: new FormControl<CountryCode>(this.INITIAL_PROFILE.country, { nonNullable: true }),
  });

  countries: { code: CountryCode; name: string }[] = [
    { code: 'OM', name: 'Oman' },
    { code: 'AE', name: 'UAE' },
    { code: 'SA', name: 'Saudi Arabia' },
    { code: 'EG', name: 'Egypt' },
  ];

  // أزرار الديمو للتحكم
  typeSomethingNullable() { this.nameNullable.setValue('Bob'); }
  typeSomethingNonNullable() { this.nameNonNullable.setValue('Bob'); }

  resetBoth() {
    this.nameNullable.reset();      // ← تصبح null
    this.nameNonNullable.reset();   // ← تعود 'Alice'
  }

  clearBoth() {
    this.nameNullable.setValue(null);
    this.nameNonNullable.setValue(''); // nonNullable لا يقبل null ⇒ استخدم '' كـ "تفريغ"
  }

  // "إعادة تعريف" القيم الابتدائية (baseline) لما هو ظاهر الآن
  rebaseBothToCurrent() {
    this.nameNullable.reset(this.nameNullable.value);
    this.nameNonNullable.reset(this.nameNonNullable.value);
  }

  // ملف شخصي: إعادة الأصل
  resetProfileToInitial() {
    // reset() بدون قيمة سيعيد baseline لكل تحكّم (وهي INITIAL_PROFILE لأننا أنشأنا بها)
    this.profile.reset(this.INITIAL_PROFILE);
  }

  // اجعل الحالة الحالية هي baseline الجديدة (كما لو حفظ المستخدم)
  rebaseProfileToCurrent() {
    this.profile.reset(this.profile.getRawValue()); // baseline become current values
  }
}
