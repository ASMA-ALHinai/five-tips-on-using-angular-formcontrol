import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ScrollToDirective } from '../app/shared/directives/scroll-to.directive';

import { Tip1BasicControlComponent } from './tips/tip1-basic-control/tip1-basic-control.component';
import { Tip2ValidatorsComponent }   from './tips/tip2-validators/tip2-validators.component';
import { Tip3UpdateOnComponent }    from './tips/tip3-update-on/tip3-update-on.component';
import { Tip4TypedFormsComponent }  from './tips/tip4-typed-forms/tip4-typed-forms.component';
import { Tip5ReactiveUxComponent }  from './tips/tip5-reactive-ux/tip5-reactive-ux.component';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';



@Component({
  selector: 'app-tips',
  standalone: true,
  templateUrl: './tips.component.html',
  // أهم سطرين لإصلاح أخطائك:
  imports: [
    RouterLink,
    CommonModule,
    ScrollToDirective,                   // يمكّن [routerLink] و fragment
    Tip1BasicControlComponent,    // يمكّن <app-tip1-basic-control/>
    Tip2ValidatorsComponent,
    Tip3UpdateOnComponent,
     ReactiveFormsModule,
    Tip4TypedFormsComponent,
    Tip5ReactiveUxComponent,
  ],
})
export class TipsComponent {

   isMenuOpen = false; // 👈 Add this property

  // (Optional) helper method to toggle menu
  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }
}
