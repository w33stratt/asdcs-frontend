import { Observable } from 'rxjs';
import { ElasticSearchResultDTO } from './dto/elastic-search-result.dto';
import { IMTEToolDTO } from './dto/imte-tool.dto';
import { ToolHangarDTO } from './dto/tool-hangar.dto';
import { TZEquipmentDTO } from './dto/tz-equipment.dto';

export interface HomeServiceInterface {
  
  /**
   * search elastic by text
   * @param searchQuery ie: DCL050
   * @param indice
   */
  searchByText(
    searchQuery: string,
    indice: string
  ): Observable<
    ElasticSearchResultDTO<IMTEToolDTO | ToolHangarDTO | TZEquipmentDTO>
  >;
}
