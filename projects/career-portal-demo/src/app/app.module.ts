import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule, Routes } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { AppComponent } from './app.component';
import { CareerPortalModule, PublicRoutingModule, ApplyRoutingModule } from '@svayam/career-portal';

const routes: Routes = [
  { path: '', redirectTo: 'jobs', pathMatch: 'full' },
  /** Apply-success “Explore more jobs” navigates here; demo has no marketing page, send users to the board. */
  { path: 'careers', redirectTo: 'jobs', pathMatch: 'full' },
  {
    path: 'admin',
    loadChildren: () => import('@svayam/career-portal').then((m) => m.AdminModule),
  },
];

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    HttpClientModule,
    RouterModule.forRoot(routes),
    PublicRoutingModule,
    ApplyRoutingModule,
    CareerPortalModule.forRoot({
      apiUrl: 'http://localhost:3000',
      adminPath: '/admin',
      omitAdminLoginRoute: false,
    }),
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
