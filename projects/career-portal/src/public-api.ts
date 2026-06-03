// ─── Core Modules ────────────────────────────────
export * from './lib/career-portal.module';
export * from './lib/public/public.module';
export * from './lib/admin/admin.module';
export * from './lib/admin/admin-components.module';
export * from './lib/admin/admin-host-routing.module';
export * from './lib/admin/admin-host.module';
export * from './lib/admin/admin.routes';
export * from './lib/apply/apply.module';

// ─── Config / Token ──────────────────────────────
export * from './lib/shared/auth/auth-config.token';

// ─── Models ──────────────────────────────────────
export * from './lib/shared/models/job.model';
export * from './lib/shared/models/application.model';

// ─── Services ────────────────────────────────────
export * from './lib/shared/services/job.service';
export * from './lib/shared/services/application.service';
export * from './lib/shared/services/http-application.service';
export * from './lib/shared/services/career-admin-navigation.service';
export * from './lib/shared/services/resume-parser.service';

// ─── Guards ──────────────────────────────────────
export * from './lib/shared/guards/admin.guard';

// ─── Public Components ───────────────────────────
export * from './lib/public/job-board/job-board.component';
export * from './lib/public/job-card/job-card.component';
export * from './lib/public/job-filter/job-filter.component';
export * from './lib/public/job-details/job-details.component';

// ─── Admin Components ────────────────────────────
export * from './lib/admin/job-list/job-list.component';
export * from './lib/admin/admin-login/admin-login.component'; 
export * from './lib/admin/job-form/job-form.component';
export * from './lib/admin/applications-list/applications-list.component';
export * from './lib/admin/application-detail/application-detail.component';

// ─── Apply Components ────────────────────────────
export * from './lib/apply/application-form/application-form.component';
export * from './lib/apply/resume-upload/resume-upload.component';
export * from './lib/apply/apply-success/apply-success.component';

// Routing Modules
export * from './lib/public/public-routing.module';
export * from './lib/admin/admin-routing.module';
export * from './lib/apply/apply-routing.module';