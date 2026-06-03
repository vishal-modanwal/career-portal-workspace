import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CAREER_ADMIN_ROUTES_WITH_LOGIN } from './admin.routes';

@NgModule({
  imports: [RouterModule.forChild(CAREER_ADMIN_ROUTES_WITH_LOGIN)],
  exports: [RouterModule],
})
export class AdminRoutingModule {}
