import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { StudentComponent } from './app/student/student';

bootstrapApplication(StudentComponent, appConfig)
  .catch((err) => console.error(err));
