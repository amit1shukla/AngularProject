import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  form: any = {
    data: {},
    successMessage:'',
    errorMessage:''
  }

constructor() { }

login(){

  console.log("form data", this.form.data)

  if(this.form.data.login == 'admin' && this.form.data.password == 'admin'){
    this.form.successMessage = 'Login successful!';
    this.form.errorMessage = '';
  } else {
    this.form.errorMessage = 'Invalid login or password.';
    this.form.successMessage = '';
  }

}

}
