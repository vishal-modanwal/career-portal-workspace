import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule, Routes } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { AppComponent } from './app.component';
import {
  CareerPortalModule,
  PublicRoutingModule,
  AdminRoutingModule,
  ApplyRoutingModule
} from '@svayam/career-portal';

const routes: Routes = [
  { path: '', redirectTo: 'jobs', pathMatch: 'full' },
];

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    HttpClientModule,
    RouterModule.forRoot(routes),
    PublicRoutingModule,    // ← /jobs routes
    AdminRoutingModule,     // ← /admin routes
    ApplyRoutingModule,     // ← /jobs/:id/apply routes
    CareerPortalModule.forRoot({
      apiUrl: 'http://localhost:3000'
    }),
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }