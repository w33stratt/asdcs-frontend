import { LoggerType } from 'src/app/core/interfaces/logger.service.interface';

export interface EnvironmentInterface {
  /**
   * Define API Call for take data
   * @example https://api.hostname.com/api
   */
  apiUrl: string;

  //TODO: delete it later if apiUrl is already fix
  reviewUrl: string;
  notifUrl: string;
  mediaUrl: string;

  /**
   * Define API Call for take personal Data data
   * @example https://api.hostname.com/api
   */
  soeApiUrlV1: string;
  soeApiUrlV2: string;

  bearerToken: string;

  /**
   * API Key header for Review Service
   * @example https://api-dev.gmf-aeroasia.co.id/utils/review
   */
  reviewApiUrl: string;

  /**
   * API Key header for Review Service
   * @example ABCD-1234-EF123-CC41
   */
  reviewApiKey: string;

  /**
   * API Key header for TMS
   * @example ABCD-1234-EF123-CC41
   */
  hilApiKey: string;

  /**
   * API Key header for TMS
   * @example ABCD-1234-EF123-CC41
   */
  soeApiKey: string;

  /**
   * Define API Call for Authentication Server
   * @example https://api.hostname.com/auth
   */
  keycloakUrl: string;

  /**
   * Define Client ID for OAuth2
   * @example 'tms-web'
   */
  keycloakClientId: string;

  /**
   * Define base url including protocol, hostname, port
   * @example http://localhost:4200
   */
  baseUrl: string;

  /**
   * Define application mode. set true for production mode
   *
   */
  production: boolean;

  /**
   * Define log type that should be printed
   * @example logger: ['warn','log']
   */
  logger: LoggerType[];

  /**
   * Define local key for encryption
   * @example 'your_s4lt_h3r3'
   */
  localKey: string;

  /**
   * Define realm for your app
   * @example 'tms'
   */
  realm: string;

  /**
   * Define API Management for PMO File Processing
   * @example https://api.hostname.com/api
   */
  mediaApiManagement: string;

  /**
   * Define Version of The Apps
   * @example 0.0.1
   */
  version: string;
}
