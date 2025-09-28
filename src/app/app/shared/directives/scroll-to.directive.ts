import { Directive, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appScrollTo]',
  standalone: true,
})
export class ScrollToDirective {
  @Input('appScrollTo') targetId = '';

  @HostListener('click', ['$event'])
  onClick(e: Event) {
    // keep router behavior but ensure scroll happens even if URL/fragment didn't change
    const el = document.getElementById(this.targetId);
    if (el) {
      e.preventDefault(); // prevents “no-op” when fragment is already set
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // optional: update the hash manually to reflect location
      history.replaceState(null, '', `#${this.targetId}`);
    }
  }
}
