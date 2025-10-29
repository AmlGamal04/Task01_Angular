import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
})
export class ContactComponent {
  nameLabel=false;
  ageLabel=false;
  emailLabel=false;
  passwordLabel=false;
  onInputChange(event: Event, field: string): void {
  const input = event.target as HTMLInputElement;
  const hasValue = input.value.trim().length > 0;

  if (field === 'name') this.nameLabel = hasValue;
  if (field === 'age') this.ageLabel = hasValue;
  if (field === 'email') this.emailLabel = hasValue;
  if (field === 'password') this.passwordLabel = hasValue;
}

}
