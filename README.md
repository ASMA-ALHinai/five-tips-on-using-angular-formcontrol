# Five Tips on Using Angular FormControl

A demo project showing **five practical ways** to use Angular’s `FormControl` directly—no need for full reactive or template-driven forms.  
Built with [Angular CLI](https://github.com/angular/angular-cli) v18.2.20.

---

## 💡 Five Practical Tips

1️⃣ **Keep it simple** – Create a `FormControl` and bind it directly.  
```ts
myControl = new FormControl('default value');
```
```html
<input type="text" [formControl]="myControl" />
```

2️⃣ **Track form states easily** – Angular provides `pristine`, `dirty`, `valid`, `invalid`, `touched`, and `untouched`.  
Perfect for instant feedback and dynamic UI styling.

3️⃣ **Control when updates happen** – With `updateOn: 'blur' | 'submit' | 'change'`, you decide if values update in real time, on blur, or only on submit.

4️⃣ **Reset smartly** – With `{ nonNullable: true }`, reset doesn’t clear your form—it restores the original value. Great for “edit” forms.

5️⃣ **React with Observables** – Subscribe to `valueChanges` and `statusChanges` to trigger API calls, sync UI, or compose RxJS pipelines.

---

✨ **Bottom line:**  
`FormControl` is **lightweight but powerful**. For small forms (login, dropdowns, quick inputs), it keeps your code clean, reactive, and flexible—without the overhead of a full form setup.

---

## 🚀 Development server

Run the app locally:

```bash
ng serve
```

Navigate to [http://localhost:4200](http://localhost:4200).  
The app will automatically reload when you change source files.

---

## 🛠️ Build

```bash
ng build
```

The build artifacts will be stored in the `dist/` directory.

---

## 🧪 Running tests

- **Unit tests**:  
  ```bash
  ng test
  ```
- **End-to-end tests** (optional):  
  ```bash
  ng e2e
  ```
  > Requires an e2e test framework such as Cypress or Playwright.

---

## 📚 Learn More

- [Angular Forms Guide](https://angular.dev/guide/forms)  
- [FormControl API Docs](https://angular.dev/api/forms/FormControl)

---

## 📄 License

MIT © 2025
