import { NgModule } from '@angular/core';
import { AdminComponentsModule } from './admin-components.module';
import { AdminRoutingModule } from './admin-routing.module';

/** Standalone career admin (includes library login at `adminPath/login`). */
@NgModule({
  imports: [AdminComponentsModule, AdminRoutingModule],
})
export class AdminModule {}
