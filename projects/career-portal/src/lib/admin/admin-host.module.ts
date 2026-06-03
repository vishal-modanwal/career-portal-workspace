import { NgModule } from '@angular/core';
import { AdminComponentsModule } from './admin-components.module';
import { AdminHostRoutingModule } from './admin-host-routing.module';

/** Career admin without library login — mount under host admin (e.g. Svayam `/admin/dashboard/career`). */
@NgModule({
  imports: [AdminComponentsModule, AdminHostRoutingModule],
})
export class AdminHostModule {}
