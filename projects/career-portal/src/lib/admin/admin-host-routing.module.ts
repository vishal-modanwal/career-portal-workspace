import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CAREER_ADMIN_ROUTES_HOST_ONLY } from './admin.routes';

@NgModule({
  imports: [RouterModule.forChild(CAREER_ADMIN_ROUTES_HOST_ONLY)],
  exports: [RouterModule],
})
export class AdminHostRoutingModule {}
