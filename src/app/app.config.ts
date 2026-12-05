import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    providePrimeNG({
      theme: {
        preset: Aura
      },
      license: 'eyJpZCI6IjJlMjI0NzU3LWQ5NTEtNGJlNC1hM2IyLTk3OWVhNTIxOTc5OSIsInByb2R1Y3QiOiJwcmltZXVpIiwidGllciI6ImNvbW11bml0eSIsInR5cGUiOiJkZXYiLCJpYXQiOjE3OTYzNzAzNDcsImV4cCI6MTgyNzkwNjM0N30.vSqO9mzx-OvWxDr2Hn1xuQcZre2IY9nUUrwa8ozGvNd2jD0VBv0Pq7WIdelcaoO4j-zAXkpytxAUkRpQpi5rDw'
    }),
  ]
};
