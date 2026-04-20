import { NgModule, ModuleWithProviders } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CAREER_AUTH_CONFIG, CareerAuthConfig } from './shared/auth/auth-config.token';

// Sirf sub-modules import karo — components nahi
import { PublicModule } from './public/public.module';
import { AdminModule } from './admin/admin.module';
import { ApplyModule } from './apply/apply.module';

@NgModule({
  imports: [
    CommonModule,
    PublicModule,    // ← components yahan hain already
    AdminModule,     // ← components yahan hain already
    ApplyModule,     // ← components yahan hain already
  ],
  exports: [
    PublicModule,    // ← export karo taaki host app use kar sake
    AdminModule,
    ApplyModule,
  ]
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