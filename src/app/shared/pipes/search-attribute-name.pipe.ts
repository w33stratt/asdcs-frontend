import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'searchAttributeName',
})
export class SearchAttributeNamePipe implements PipeTransform {
  transform(value: string): string {
    if (value === 'acreg') {
      return 'A/C Reg(s)';
    } else if (value === 'actype') {
      return 'A/C Type(s)';
    } else if (value === 'ataNumber') {
      return 'ATA';
    } else if (value === 'dateCloseFrom') {
      return 'Date Close (From)';
    } else if (value === 'dateCloseTo') {
      return 'Date Close (To)';
    } else if (value === 'dateOccurFrom') {
      return 'Date Occur (From)';
    } else if (value === 'dateOccurTo') {
      return 'Date Occur (To)';
    } else if (value === 'dueDateFrom') {
      return 'Due Date (From)';
    } else if (value === 'dueDateTo') {
      return 'Due Date (To)';
    } else if (value === 'itemId') {
      return 'Item ID';
    } else if (value === 'subAtaNumber') {
      return 'Sub ATA';
    } else if (value === 'subject') {
      return 'Subject';
    } else if (value === 'status') {
      return 'Status';
    } else if (value === 'customer') {
      return 'Customer';
    } else if (value === 'priorityId') {
      return 'Priority';
    } else if (value === 'categoryId') {
      return 'Category';
    } else if (value === 'optionId') {
      return 'Option';
    } else if (value === 'reason') {
      return 'Reason';
    } else if (value === 'repetitive') {
      return 'Repetitive';
    } else if (value === 'noticeStatus') {
      return 'Notice of Status';
    } else {
      //Default Value
      return value;
    }
  }
}