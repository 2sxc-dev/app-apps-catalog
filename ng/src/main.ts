import { provideZoneChangeDetection } from "@angular/core";
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';

// sxc-angular assigns this webpack variable on startup, but the esbuild-based Angular builder doesn't define it.
// Without this line the app crashes with a ReferenceError as soon as app-root has an angular-path attribute.
(globalThis as any).__webpack_public_path__ ??= "";

bootstrapApplication(AppComponent, {...appConfig, providers: [provideZoneChangeDetection(), ...appConfig.providers]})
  .catch((err) => console.error(err));