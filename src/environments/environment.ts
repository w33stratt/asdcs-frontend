// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

import { EnvironmentInterface } from './environment.interface';

export const environment: EnvironmentInterface = {
  production: false,
  version: '1.0.1',
  soeApiUrlV2: 'https://api.gmf-aeroasia.co.id/th/soev2/v2/employee/',
  soeApiUrlV1: 'https://api.gmf-aeroasia.co.id/th/soe/v1/',
  keycloakUrl: 'https://dev-auth.gmf-aeroasia.co.id/auth',
  baseUrl: 'http://localhost:4200',
  logger: ['error', 'log', 'warn', 'debug'],
  localKey: 'st+NnHcipOHKvd0WCcBjqLKbo9nV8sY0',
  realm: 'asdcs',
  keycloakClientId: 'asdcs-web',
  hilApiKey: '',
  soeApiKey: '543C-EF0B-4137-A27F',
  //apiUrl: 'http://localhost:8000',
  apiUrl: 'http://172.16.41.107:8015',
  bearerToken: '164|eIrj9ZKRfYsc42oWTUFqYVOoh1btnVe7tJaGfpsq',
  mediaApiManagement:
    'https://api.gmf-aeroasia.co.id/innovation/utils/v1/api/media',
  reviewApiUrl: 'https://api.gmf-aeroasia.co.id/utils/review',
  reviewApiKey: 'E7B8-48B9-FD36-E02F-56F3',
  reviewUrl: 'https://api-dev.gmf-aeroasia.co.id/utils/review',
  notifUrl: 'https://api-dev.gmf-aeroasia.co.id/innovation/utils',
  mediaUrl: 'https://api-dev.gmf-aeroasia.co.id/innovation/utils/v1/api/media',
};
