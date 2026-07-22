import { Component } from '@angular/core';
import { AccountService } from '../Services/account-service';
import { Router } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login-component',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login-component.html',
  styleUrl: './login-component.css',
})
export class LoginComponent {
  loginform: FormGroup;
  isLoginFormSubmitted: boolean = false;
  constructor(
    private accountService: AccountService,
    private router: Router,
  ) {
    this.loginform = new FormGroup({
      username: new FormControl(null, [Validators.required, Validators.email]),
      password: new FormControl(null, [Validators.required]),
    });
  }

  get login_emailControl(): any {
    return this.loginform.controls['username'];
  }

  get login_passwordControl(): any {
    return this.loginform.controls['password'];
  }

  loginSubmitted() {
    this.isLoginFormSubmitted = true;

    if (this.loginform.valid) {
      this.accountService.SignIN(this.loginform.value).subscribe({
        next: (Response: any) => {
          console.log(Response);
          console.log('+++++++++++++++++++++++++++++++++++++++++++++++++++');
          console.log(Response.jwtToken);
          console.log('****************************************************');

          localStorage.setItem('token', Response.jwtToken);

          this.isLoginFormSubmitted = false;
          this.loginform.reset();
          this.router.navigate(['/success']);
        },
        error: (er: any) => console.error(er),
      });
    }
  }
}
