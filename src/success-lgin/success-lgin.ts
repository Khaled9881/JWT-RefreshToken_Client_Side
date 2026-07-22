import { Component, OnInit, signal } from '@angular/core';
import { PersonsService } from '../Services/persons-service';
import { AccountService } from '../Services/account-service';

@Component({
  selector: 'app-success-lgin',
  imports: [],
  templateUrl: './success-lgin.html',
  styleUrl: './success-lgin.css',
})
export class SuccessLgin {
  token = signal<string | null>(null);

  constructor(
    private personservice: PersonsService,
    private accountService: AccountService,
  ) {}

  ngOnInit(): void {
    this.token.set(localStorage.getItem('token'));

    this.personservice.GetAllPersons().subscribe({
      next: (response) => {
        console.log(response);
      },
      error: (er) => {
        console.error(er);
        this.resfresh();
      },
    });
  }

  public resfresh() {
    this.accountService.Refresh().subscribe({
      next: (response: any) => {
        console.log('Token refreshed successfully');
        localStorage.setItem('token', response.newAccessToken); // ✅ pull out the actual string
        window.location.reload();
      },
      error: (er) => console.log(er),
    });
  }
}
