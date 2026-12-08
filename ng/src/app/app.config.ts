import { ContentManagerModule, SxcRootModule } from "@2sic.com/sxc-angular";
import {
  provideHttpClient,
  withInterceptorsFromDi,
  withXhr
} from "@angular/common/http";
import { ApplicationConfig, importProvidersFrom } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { provideRouter } from "@angular/router";
import { routes } from "./app.routes";

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    importProvidersFrom(
      BrowserModule, // this tells Angular to run in a browser
      BrowserAnimationsModule,
      SxcRootModule, // this is important in the app-root, as it ensures that context is shared in sub-modules
      ContentManagerModule
    ),
    provideHttpClient(withXhr(), withInterceptorsFromDi()),
  ],
};
