import 'flowbite';

import { APP_INITIALIZER, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { StoreModule } from '@ngrx/store';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';
import {
  CoreModule,
  KeycloakAngularModule,
  KeycloakBearerInterceptor,
  KeycloakService,
} from 'keycloak-angular';
import { HeroIconModule, allIcons } from 'ng-heroicon';
import { DateFnsModule } from 'ngx-date-fns';
import { ToastrModule } from 'ngx-toastr';
import { environment } from 'src/environments/environment';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoadingInterceptor } from './providers/http/http-loading.interceptor';
import { HttpReviewApiHeader } from './providers/http/http-review-api-header.interceptor';
import { HttpSoeApiHeader } from './providers/http/http-soe-api-header.interceptor';
import { LoadingService } from './shared/components/loading/service/loading.service';
import { SharedModule } from './shared/shared.module';
import { LocalstorageService } from './core/services/localstorage/localstorage.service';
import { appReducer } from './core/states/app.reducer';

function initializeKeycloak(keycloak: KeycloakService) {
  return () =>
    keycloak.init({
      config: {
        url: environment.keycloakUrl,
        realm: environment.realm,
        clientId: environment.keycloakClientId,
      },
      enableBearerInterceptor: true,
      loadUserProfileAtStartUp: true,
      bearerPrefix: 'Bearer',
      bearerExcludedUrls: ['assets/'],
      initOptions: {
        onLoad: 'login-required',
        checkLoginIframe: false,
      },
    });
}

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserAnimationsModule,
    BrowserModule,
    AppRoutingModule,
    RouterModule,
    HttpClientModule,
    KeycloakAngularModule,
    CoreModule,
    SharedModule,
    KeycloakAngularModule,
    ToastrModule.forRoot({
      timeOut: 1000,
      progressBar: true,
      progressAnimation: 'increasing',
    }),
    DateFnsModule.forRoot(),
    HeroIconModule.forRoot(
      { ...allIcons },
      {
        defaultHostDisplay: 'inlineBlock', // default 'none'
        attachDefaultDimensionsIfNoneFound: true, //
      }
    ),
    StoreModule.forRoot({ apps: appReducer }),
    StoreDevtoolsModule.instrument({
      maxAge: 25,
      logOnly: environment.production,
    }),
    HeroIconModule.forRoot(
      { ...allIcons },
      {
        defaultHostDisplay: 'inlineBlock', // default 'none'
        attachDefaultDimensionsIfNoneFound: true, //
      }
    ),
  ],
  providers: [
    LoadingService,
    LocalstorageService,
    {
      provide: APP_INITIALIZER,
      useFactory: initializeKeycloak,
      multi: true,
      deps: [KeycloakService],
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: KeycloakBearerInterceptor,
      multi: true,
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: LoadingInterceptor,
      multi: true,
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: HttpSoeApiHeader,
      multi: true,
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: HttpReviewApiHeader,
      multi: true,
    },
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
