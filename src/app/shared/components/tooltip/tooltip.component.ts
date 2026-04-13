// tooltip.component.ts
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-tooltip',
  templateUrl: 'tooltip.component.html', // Memuat template HTML dari file terpisah
  styleUrls: ['tooltip.component.css'], // Masukkan file CSS jika diperlukan
})
export class TooltipComponent {
  @Input() background: string = 'bg-[#006298]'; // default
  @Input() tooltipText: string = '';
}
