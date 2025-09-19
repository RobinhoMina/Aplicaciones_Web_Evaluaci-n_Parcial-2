import 'zone.js';
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';

console.log('main.ts loaded');

bootstrapApplication(AppComponent, appConfig)
  .then(() => {
    console.log('Angular app bootstrapped successfully!');
  })
  .catch(err => {
    console.error('Error bootstrapping Angular app:', err);
  });
