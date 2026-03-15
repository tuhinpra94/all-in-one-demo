import { Component } from '@angular/core';
import { ReactiveFormComponent } from '../Components/ReactiveForm/reactive-form/reactive-form.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ReactiveFormComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}
