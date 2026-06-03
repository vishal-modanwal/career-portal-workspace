import { NgModule, ModuleWithProviders } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CAREER_AUTH_CONFIG, CareerAuthConfig } from './shared/auth/auth-config.token';
import { ApplicationService } from './shared/services/application.service';
import { HttpApplicationService } from './shared/services/http-application.service';
import { PublicModule } from './public/public.module';
import { ApplyModule } from './apply/apply.module';

@NgModule({
  imports: [
    CommonModule,
    PublicModule,
    ApplyModule,
  ],
  exports: [
    PublicModule,
    ApplyModule,
  ]
})
export class CareerPortalModule {
  static forRoot(config: CareerAuthConfig): ModuleWithProviders<CareerPortalModule> {
    return {
      ngModule: CareerPortalModule,
      providers: [
        { provide: CAREER_AUTH_CONFIG, useValue: config },
        { provide: ApplicationService, useClass: HttpApplicationService },
      ],
    };
  }
}