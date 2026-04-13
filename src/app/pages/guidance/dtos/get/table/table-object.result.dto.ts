import { TableMetaDTO } from './table-meta.dto';

export interface TableObjectResultDTO<T> {
  message: string;
  data: T[];
  meta: TableMetaDTO;
  totalSelected: number;
  totalAll: number;
  totalPage: number;
}
