
import { Component } from '@angular/core';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {

  form: any = {

    data: {
      name: '',
      email: '',
      password: '',
      confirmPassword: ''
    },

    successMessage: '',
    errorMessage: ''

  };

  constructor() {}

  register() {

    this.form.successMessage = '';
    this.form.errorMessage = '';

    // Validate empty fields
    if (
      !this.form.data.name ||
      !this.form.data.email ||
      !this.form.data.password ||
      !this.form.data.confirmPassword
    ) {

      this.form.errorMessage = 'Please fill all fields';
      return;
    }

    // Validate password
    if (
      this.form.data.password !==
      this.form.data.confirmPassword
    ) {

      this.form.errorMessage = 'Password does not match';
      return;
    }

    // Registration successful
    this.form.successMessage = 'Registration successful!';

    console.log('Registration Data:', this.form.data);

  }

}
