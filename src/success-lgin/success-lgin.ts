import { Component, OnInit, signal } from '@angular/core';
import { PersonsService } from '../Services/persons-service';

@Component({
  selector: 'app-success-lgin',
  imports: [],
  templateUrl: './success-lgin.html',
  styleUrl: './success-lgin.css',
})
export class SuccessLgin {
  token = signal<string | null>(null);

  constructor(private personservice: PersonsService) {}

  ngOnInit(): void {
    this.token.set(localStorage.getItem('token'));

    this.personservice.GetAllPersons().subscribe({
      next: (response) => {
        console.log(response);
      },
      error: (er) => console.error(er),
    });
  }
}
