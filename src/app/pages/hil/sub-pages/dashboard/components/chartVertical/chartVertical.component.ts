import {
  Component,
  HostListener,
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
  ApexPlotOptions,
  ApexResponsive,
  ApexXAxis,
  ApexLegend,
  ApexFill,
} from 'ng-apexcharts';
import { BaseComponent } from 'src/app/core/components/base.component';
import { hexColors } from 'src/app/core/consts/hex-color.const';
import {
  HILByAircraftTypePerWeekDTO,
  HILDashboardSerieDTO,
} from 'src/app/pages/hil/dto/hil-dashboard.dto';

export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  dataLabels: ApexDataLabels;
  plotOptions: ApexPlotOptions;
  responsive: ApexResponsive[];
  xaxis: ApexXAxis;
  legend: ApexLegend;
  fill: ApexFill;
  color: string[];
};

@Component({
  selector: 'app-chartVertical',
  templateUrl: './chartVertical.component.html',
  styleUrls: ['./chartVertical.component.css'],
})
export class ChartVerticalComponent extends BaseComponent implements OnChanges {
  @Input() hilByAircraftTypePerWeek: HILByAircraftTypePerWeekDTO;

  @ViewChild('chart') chart: ChartComponent;
  public chartOptions: Partial<ChartOptions>;

  screenWidth: number;

  constructor() {
    super();
    this.getScreenSize();
    this.chartOptions = {
      color: [],
      series: [],
      chart: {
        type: 'bar',
        height: 350,
        width: 0,
        stacked: true, // Enable stacking
        stackType: '100%',
        toolbar: {
          show: false,
        },
        zoom: {
          enabled: true,
        },
      },
      responsive: [
        {
          breakpoint: 480,
          options: {
            legend: {
              position: 'bottom',
              offsetX: -10,
              offsetY: 0,
            },
          },
        },
      ],
      plotOptions: {
        bar: {
          horizontal: false,
        },
      },
      xaxis: {
        type: 'category',
        categories: [],
      },
      legend: {
        position: 'bottom',
        offsetX: 40,
      },
      dataLabels: {
        enabled: false,
      },
      fill: {
        opacity: 1,
      },
    };
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.updateChartOption(changes['hilByAircraftTypePerWeek'].currentValue);
  }

  @HostListener('window:resize', ['$event'])
  getScreenSize() {
    this.screenWidth = window.innerWidth;
  }

  updateChartOption(value: HILByAircraftTypePerWeekDTO) {
    if (value) {
      this.chartOptions.chart = {
        type: 'bar',
        height: 350,
        width:
          this.screenWidth <= 1000 ? value.categories.length * 210 : '100%',
        stacked: true, // Enable stacking
        stackType: '100%',
        toolbar: {
          show: false,
        },
        zoom: {
          enabled: true,
        },
      };
      this.chartOptions.series = value.series;
      const weekCount =
        value.series.length > 1 ? value.series[0].data.length : 0;

      const xaxisCategories: string[] = this.chartOptions.xaxis.categories;
      xaxisCategories.splice(0, xaxisCategories.length);
      for (let i = 0; i < weekCount; i++) {
        const week: string = 'w' + (i + 1);
        this.chartOptions.color.push(hexColors[i]);
        xaxisCategories.push(week);
      }
    }
  }
}
