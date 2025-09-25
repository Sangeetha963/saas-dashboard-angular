import { Component,Input } from '@angular/core';

@Component({
  selector: 'app-chart',
  templateUrl: './chart.component.html',
  styleUrls: ['./chart.component.scss']
})
export class ChartComponent {
  @Input() data: number[] = [];   // <-- now you can bind [data]
  @Input() title: string = '';    // <-- this allows [title]
}
