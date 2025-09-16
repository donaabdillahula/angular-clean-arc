import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'dashboard-page',
  standalone: true,
  imports: [MatToolbarModule, MatSidenavModule, MatListModule],
  template: `
  <mat-sidenav-container class="layout">
    <mat-sidenav mode="side" opened>
      <mat-nav-list>
        <a mat-list-item routerLink="/dashboard">Dashboard</a>
      </mat-nav-list>
    </mat-sidenav>
    <mat-sidenav-content>
      <mat-toolbar color="primary">Admin</mat-toolbar>
      <div class="p">Welcome to the admin dashboard.</div>
    </mat-sidenav-content>
  </mat-sidenav-container>
  `,
  styles:[`.layout{height:100vh}.p{padding:16px}`]
})
export class DashboardPage {}
