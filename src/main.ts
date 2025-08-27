import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app';
import { provideHttpClient } from '@angular/common/http';

bootstrapApplication(AppComponent, {
  providers: [
    // É aqui que registraremos os serviços mais tarde, como o HttpClient
    provideHttpClient()
  ]
})
  .catch(err => console.error(err));