import { Component, DestroyRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { AsyncPipe, JsonPipe } from '@angular/common';
import {
  debounceTime, distinctUntilChanged, filter, map,
  startWith, switchMap, catchError, of, tap, finalize
} from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

type Product = { id: number; name: string };

@Component({
  selector: 'app-tip5-reactive-ux',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './tip5-reactive-ux.component.html',
  styleUrl: './tip5-reactive-ux.component.css'
})
export class Tip5ReactiveUxComponent {
  private destroyRef = inject(DestroyRef);

  // Control: min length 2, updateOn change for instant UX
  searchCtrl = new FormControl<string>('', {
    nonNullable: true,
    updateOn: 'change',
    validators: [Validators.minLength(2)],
  });

  // Expose value/status streams with initial emissions
  value$  = this.searchCtrl.valueChanges.pipe(startWith(this.searchCtrl.value));
  status$ = this.searchCtrl.statusChanges.pipe(startWith(this.searchCtrl.status));

  // “Loading” flag for the search pipeline (UI spinner)
  searching = false;

  // Live results fed from valueChanges
  results$ = this.searchCtrl.valueChanges.pipe(
    debounceTime(350),
    distinctUntilChanged(),
    tap(() => { /* whenever user types, we don't validate unless minLen met */
      // optional side-effect
    }),
    filter(q => q.trim().length >= 2),           // only search if 2+ chars
    tap(() => this.searching = true),
    switchMap(q =>
      this.fakeSearch(q).pipe(                   // cancel previous in-flight call
        catchError(() => of([] as Product[])),   // keep UI happy on error
        finalize(() => this.searching = false),
      )
    ),
    startWith([] as Product[])
  );

  // Minimal “backend” to demonstrate cancel/debounce
  private fakeSearch(query: string) {
    // Pretend we have a static catalog
    const catalog: Product[] = [
      { id: 1, name: 'Angular Pro Tips' },
      { id: 2, name: 'Reactive Forms Mastery' },
      { id: 3, name: 'Signals & RxJS' },
      { id: 4, name: 'Tailwind UI Toolkit' },
      { id: 5, name: 'TypeScript Essentials' },
    ];
    // Simulate latency + case-insensitive contains
    return of(
      catalog.filter(p => p.name.toLowerCase().includes(query.toLowerCase()))
    ).pipe(debounceTime(500)); // pretend network delay
  }

  // Optional: demonstrate subscribing in TS (for logging/analytics)
  ngOnInit() {
    this.searchCtrl.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(v => console.log('[valueChanges]', v));

    this.searchCtrl.statusChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(s => console.log('[statusChanges]', s));
  }

  // Styling helper for the status chip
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
