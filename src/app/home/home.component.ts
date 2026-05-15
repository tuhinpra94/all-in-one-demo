import { Component } from '@angular/core';
import { ReactiveFormComponent } from '../Components/ReactiveForm/reactive-form/reactive-form.component';
import { HeaderComponent } from '../Layout/header/header.component';
import { RouterModule } from "@angular/router";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ReactiveFormComponent, HeaderComponent, RouterModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  

}
