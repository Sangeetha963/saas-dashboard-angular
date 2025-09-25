import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
  revenueData = [12000, 15000, 18000, 20000, 22000, 25000];
  ordersData = [30, 50, 45, 70, 90, 100];
}
