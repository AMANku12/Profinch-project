import { Component, inject } from '@angular/core';
import {
  FormGroup,
  ReactiveFormsModule,
  Validators,
  FormControl,
  ValidatorFn,
} from '@angular/forms';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatDialogModule } from '@angular/material/dialog';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatGridList, MatGridListModule, MatGridTile } from '@angular/material/grid-list';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-customer-onboarding',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatCheckboxModule,
    MatGridListModule,
    MatGridTile,
  ],
  templateUrl: './customer-onboarding.html',
  styleUrl: './customer-onboarding.css',
})
export class CustomerOnboarding {
  private _snackbar = inject(MatSnackBar);

  id_number_validated: boolean = false;

  are_all_fields_validated = false;

  ngOnInit() {
    const idType = this.customerForm.get('id_type');
  const idNumber = this.customerForm.get('id_number');

  idType?.valueChanges.subscribe((value) => {
    if (value) {
      idNumber?.enable();
    } else {
      idNumber?.disable();
      idNumber?.reset();
    }
  });

    this.customerForm.statusChanges.subscribe((status) => {
      this.are_all_fields_validated = status === 'VALID';
      console.log('Form Status:', status, 'All Fields Validated:', this.are_all_fields_validated);
    });
  }

  openSnackBar() {
    this._snackbar.open('Form submitted successfully!', 'Close');
  }

  id_number_validator(event: Event) {
    const control = this.customerForm.get('id_number');
    const idNumber = (event.target as HTMLInputElement).value;
    const idType = this.customerForm.get('id_type')?.value;

    if (!idType || !idNumber) return;

    let isValid = true;

    if (idType === 'Aadhar') {
      isValid = /^[2-9]{1}[0-9]{3}\s[0-9]{4}\s[0-9]{4}$/.test(idNumber);
    } else if (idType === 'PAN') {
      isValid = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(idNumber);
    } else if (idType === 'Passport') {
      isValid = /^[A-PR-WYa-pr-wy][1-9]\d\s?\d{4}[1-9]$/.test(idNumber);
    } else if (idType === 'Voter ID') {
      isValid = /^[A-Z]{3}[0-9]{7}$/.test(idNumber);
    }

    if (!isValid) {
      control?.setErrors({ invalidId: true });
    } else {
      control?.setErrors(null);
    }
    this.id_number_validated = true;
  }

  genders = ['Male', 'Female', 'Other'];
  titles = ['Mr.', 'Ms.', 'Mrs.', 'Dr.'];
  phone_codes = ['+91'];

  today = new Date();

  nameValidators = [
    Validators.required,
    Validators.minLength(2),
    Validators.maxLength(30),
    Validators.pattern('^[a-zA-Z ]+$'),
  ];

  customerForm = new FormGroup({
    title: new FormControl('', Validators.required),
    firstName: new FormControl('', this.nameValidators),
    middleName: new FormControl('', this.nameValidators.slice(1, -1)),
    lastName: new FormControl('', this.nameValidators),
    gender: new FormControl('', Validators.required),
    dob: new FormControl('', Validators.required),
    minor: new FormControl(false),
    mother_name: new FormControl('', this.nameValidators),
    father_name: new FormControl('', this.nameValidators),

    address: new FormGroup({
      building: new FormControl('', [Validators.required, Validators.pattern('^[a-zA-Z0-9\\s]+$')]),
      area: new FormControl('', [Validators.required, Validators.pattern('^[a-zA-Z0-9\\s]+$')]),
      city: new FormControl('', [Validators.required, Validators.pattern('^[a-zA-Z\\s]+$')]),
      state: new FormControl('', [Validators.required, Validators.pattern('^[a-zA-Z\\s]+$')]),
      country: new FormControl('', [Validators.required, Validators.pattern('^[a-zA-Z\\s]+$')]),
      pincode: new FormControl('', [Validators.required, Validators.pattern('^[0-9]{6}$')]),
    }),

    email: new FormControl('', [Validators.required, Validators.email]),
    phone: new FormControl('', [Validators.required, Validators.pattern('^[0-9]{10}$')]),
    phone_code: new FormControl('+91'),
    id_type: new FormControl('', [Validators.required]),
    id_number: new FormControl({ value: '', disabled: true }, Validators.required),
  });

  get is_minor(): boolean {
    const dobValue = this.customerForm.get('dob')?.value;
    if (!dobValue) return false;
    const temp = new Date().getFullYear() - new Date(dobValue).getFullYear() < 18;
    this.customerForm.get('minor')?.setValue(temp);
    return temp;
  }

  get title() {
    return this.customerForm.get('title');
  }

  get firstName() {
    return this.customerForm.get('firstName');
  }

  get middleName() {
    return this.customerForm.get('middleName');
  }

  get lastName() {
    return this.customerForm.get('lastName');
  }

  get email() {
    return this.customerForm.get('email');
  }

  get phone() {
    return this.customerForm.get('phone');
  }

  get phone_code() {
    return this.customerForm.get('phone_code');
  }

  get id_number() {
    return this.customerForm.get('id_number');
  }

  get gender() {
    return this.customerForm.get('gender');
  }

  get dob() {
    return this.customerForm.get('dob');
  }

  get minor() {
    return this.customerForm.get('minor');
  }

  get father_name() {
    return this.customerForm.get('father_name');
  }

  get mother_name() {
    return this.customerForm.get('mother_name');
  }

  get building() {
    return this.customerForm.get('address.building');
  }

  get area() {
    return this.customerForm.get('address.area');
  }

  get city() {
    return this.customerForm.get('address.city');
  }

  get state() {
    return this.customerForm.get('address.state');
  }

  get country() {
    return this.customerForm.get('address.country');
  }

  get pincode() {
    return this.customerForm.get('address.pincode');
  }

  get id_type() {
    return this.customerForm.get('id_type');
  }

  get fullName(): string {
    const title = this.customerForm.get('title')?.value || '';
    const first = this.customerForm.get('firstName')?.value || '';
    const middle = this.customerForm.get('middleName')?.value || '';
    const last = this.customerForm.get('lastName')?.value || '';
    return `${title} ${first} ${middle} ${last}`.trim();
  }

  submit() {
    const confirmed = window.confirm('Are you sure?');
    if (confirmed) {
      this.openSnackBar();
    } else {
      return;
    }

    console.log(this.customerForm.value);
    // alert('Form Submitted! Check console for details.');
    sessionStorage.setItem('customerData', JSON.stringify(this.customerForm.value));
    sessionStorage.setItem('customerDataSubmitted', 'true');
  }
}
