import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { MainComponent } from './main/main.component';
import { FooterComponent } from './footer/footer.component';
import { HeadComponent } from "./head/head.component";
import { JournalEntryComponent } from "./journal-entry/journal-entry.component";

@Component({
  selector: 'app-root',
  imports: [JournalEntryComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'first-projet';
  profile = '/favicon.ico'
}
