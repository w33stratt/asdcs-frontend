import { Pipe, PipeTransform } from '@angular/core';
import * as moment from 'moment';

@Pipe({
  name: 'dateFormattedCard',
})
export class DateFormattedCardPipe implements PipeTransform {
  transform(value: string): unknown {
    return moment(value.slice(0, 10)).format('DD/MM/YYYY');
  }
}
