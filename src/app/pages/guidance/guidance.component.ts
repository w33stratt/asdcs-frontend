import { Component, OnInit } from '@angular/core';
import { KeycloakService } from 'keycloak-angular';
import { BaseComponent } from 'src/app/core/components/base.component';
import { LocalServiceEnum } from 'src/app/core/enums/local-service.enum';
import { LocalstorageService } from 'src/app/core/services/localstorage/localstorage.service';

@Component({
  selector: 'app-guidance',
  templateUrl: './guidance.component.html',
  styleUrls: ['./guidance.component.css'],
})
export class GuidanceComponent {}
