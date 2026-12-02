
import { Component } from '@angular/core';
import { HttpserviceService } from '../httpservice.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {

  form: any = {
    data: {},
    successMessage: '',
    errorMessage: '',
    inputerror: {}

  };

  constructor(private httpService: HttpserviceService) { }

  signUp() {
    this.form.successMessage = '';
    this.form.errorMessage = '';
    this.form.inputerror = {};

    this.httpService.post('http://localhost:8080/Auth/signUp', this.form.data, (response: any) => {
      console.log('response: ', response);
      if (response.success == false && response.result.message) {
        this.form.errorMessage = response.result.message;
      }

      if (response.success == false && response.result.inputerror) {
        this.form.inputerror = response.result.inputerror;
      }

      if (response.success == true) {
        this.form.successMessage = response.result.message;
      }
    })

  }

}
