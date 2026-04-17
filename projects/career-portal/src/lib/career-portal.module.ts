import { NgModule, ModuleWithProviders } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CAREER_AUTH_CONFIG, CareerAuthConfig } from './shared/auth/auth-config.token';

@NgModule({
  imports: [CommonModule],
})
export class CareerPortalModule {
  static forRoot(config: CareerAuthConfig): ModuleWithProviders<CareerPortalModule> {
    return {
      ngModule: CareerPortalModule,
      providers: [
        { provide: CAREER_AUTH_CONFIG, useValue: config },
      ],
    };
  }
}