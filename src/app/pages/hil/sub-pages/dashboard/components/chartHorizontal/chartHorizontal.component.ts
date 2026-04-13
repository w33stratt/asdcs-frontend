import {
  Component,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import {
  ApexAxisChartSeries,
  ApexChart,
  ChartComponent,
  ApexDataLabels,
  ApexXAxis,
  ApexPlotOptions,
  ApexStroke,
  ApexTitleSubtitle,
  ApexTooltip,
  ApexFill,
  ApexLegend,
} from 'ng-apexcharts';
import { Subject } from 'rxjs';
import { BaseComponent } from 'src/app/core/components/base.component';
import {
  HILByAircraftTypePerWeekDTO,
  HILByOptionPerTypeDTO,
} from '../../../../dto/hil-dashboard.dto';

export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  dataLabels: ApexDataLabels;
  plotOptions: ApexPlotOptions;
  xaxis: ApexXAxis;
  stroke: ApexStroke;
  title: ApexTitleSubtitle;
  tooltip: ApexTooltip;
  fill: ApexFill;
  legend: ApexLegend;
};

@Component({
  selector: 'app-chartHorizontal',
  templateUrl: './chartHorizontal.component.html',
  styleUrls: ['./chartHorizontal.component.css'],
})
export class ChartHorizontalComponent
  extends BaseComponent
  implements OnChanges
{
  @Input() hilByOptionPerType: HILByOptionPerTypeDTO;
  @Input() title: string = 'Loading';

  @ViewChild('chart')
  chart: ChartComponent;
  public chartOptions: Partial<ChartOptions>;

  constructor() {
    super();
    this.chartOptions = {
      series: [],
      chart: {
        type: 'bar',
        height: 0,
        stacked: true,
        stackType: 'normal',
        toolbar: {
          show: false,
        },
      },
      plotOptions: {
        bar: {
          horizontal: true,
        },
      },
      xaxis: {
        categories: [],
      },

      tooltip: {
        y: {
          formatter: function (val) {
            return val.toString();
          },
        },
      },
      fill: {
        opacity: 1,
        colors: ['#266BC5', '#BDAA1E', '#11BD22', '#BD1C03'],
      },
      legend: {
        position: 'bottom',
        horizontalAlign: 'center',
        offsetX: 40,
      },
    };
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.updateChartOption(changes['hilByOptionPerType'].currentValue);
  }

  updateChartOption(value: HILByOptionPerTypeDTO) {
    if (value) {
      this.chartOptions.chart = {
        type: 'bar',
        height:
          value.categories.length && value.categories.length > 2
            ? value.categories.length * 100
            : !value.categories.length
            ? 'auto'
            : 200,
        stacked: true,
        stackType: 'normal',
        toolbar: {
          show: false,
        },
      };
      this.chartOptions.series = value.series;

      const xaxisCategories: string[] = this.chartOptions.xaxis.categories;
      xaxisCategories.splice(0, xaxisCategories.length);

      for (let i = 0; i < value.categories.length; i++) {
        xaxisCategories.push(value.categories[i]);
      }
    }
  }
}
 