import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-card-guidance',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.css'],
})
export class CardComponent implements OnChanges {
  @Input() title: string = 'Title';
  @Input() subTitle: string = '';
  @Input() class: string = '';
  @Input() highlight: boolean = false;

  ngOnChanges(changes: SimpleChanges): void {
    if (
      changes['highlight'] &&
      changes['highlight']?.previousValue != changes['highlight']?.currentValue
    ) {
      // console.log('table content change => ', this.highlight)
    }
  }
}
