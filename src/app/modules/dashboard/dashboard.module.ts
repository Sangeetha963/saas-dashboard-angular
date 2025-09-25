import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardComponent } from './dashboard/dashboard.component';
import { SummaryCardComponent } from './components/summary-card/summary-card.component';
import { ChartComponent } from './components/chart/chart.component';


@NgModule({
  declarations: [
    DashboardComponent,
    SummaryCardComponent,
    ChartComponent
  ],
  imports: [
    CommonModule,
    DashboardRoutingModule
  ]
})
export class DashboardModule { }
