import {Component, signal} from '@angular/core'
import { RouterOutlet } from '@angular/router';
import {Header} from './header/header';
import {FooterComponent} from './footer-component/footer-component';
import { MainComponent } from './main-component/main-component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, MainComponent ,FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('primer-aplicacion-aplicatvo-angular');
}


