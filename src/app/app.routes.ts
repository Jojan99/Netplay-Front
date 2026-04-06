import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { roleGuard } from './guards/role.guard';

import { SignInComponent }            from './pages/sign-in/sign-in/sign-in.component';
import { RegisterCompanyComponent }   from './pages/register-company/register-company.component';
import { ConfirmEmailComponent }      from './pages/confirm-email/confirm-email.component';
import { UserComponent }              from './pages/user/user.component';
import { DashboardComponent }         from './dashboard/dashboard.component';
import { FinanceComponent }           from './pages/finance/finance.component';
import { LayoutComponent }            from './components/layout/layout.component';
import { HistoryFactureComponent }    from './pages/history-facture/history-facture.component';
import { EgresosComponent }           from './pages/egresos/egresos.component';
import { ReportPaidComponent }        from './pages/report-paid/report-paid.component';
import { MaintenanceTicketComponent } from './pages/soport-client/maintenance-ticket/maintenance-ticket.component';
import { TaskTicketComponent }        from './pages/soport-client/task-ticket/task-ticket.component';
import { OntDetailsComponent }        from './pages/admin-olt/ont-details/ont-details.component';
import { OntDeviceComponent }         from './gestionClient/ont-device/ont-device.component';
import { StaffComponent }             from './pages/staff/staff.component';
import { BillingConfigComponent }     from './pages/billing-config/billing-config.component';
import { ResumenComponent }           from './pages/resumen/resumen.component';
import { MikrotikComponent }         from './pages/mikrotik/mikrotik.component';
import { ProfileComponent }          from './pages/profile/profile.component';

// Roles: 2=Admin | 3=Técnico | 4=Contador

export const routes: Routes = [
  {
    path: 'dashboard',
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: 'home', component: DashboardComponent },
      {
        path: 'usuario',
        component: UserComponent,
        canActivate: [roleGuard],
        data: { roles: [2] },
      },
      {
        path: 'finanzas',
        component: FinanceComponent,
        canActivate: [roleGuard],
        data: { roles: [2, 4] },
      },
      {
        path: 'egresos',
        component: EgresosComponent,
        canActivate: [roleGuard],
        data: { roles: [2, 4] },
      },
      {
        path: 'report-paid',
        component: ReportPaidComponent,
        canActivate: [roleGuard],
        data: { roles: [2, 4] },
      },
      {
        path: 'history-Facture',
        component: HistoryFactureComponent,
        canActivate: [roleGuard],
        data: { roles: [2, 4] },
      },
      {
        path: 'created-ticket',
        component: MaintenanceTicketComponent,
        canActivate: [roleGuard],
        data: { roles: [2, 3] },
      },
      {
        path: 'view-ticket',
        component: TaskTicketComponent,
        canActivate: [roleGuard],
        data: { roles: [2, 3] },
      },
      {
        path: 'olt-datail',
        component: OntDetailsComponent,
        canActivate: [roleGuard],
        data: { roles: [2] },
      },
      {
        path: 'router',
        component: OntDeviceComponent,
        canActivate: [roleGuard],
        data: { roles: [2] },
      },
      {
        path: 'staff',
        component: StaffComponent,
        canActivate: [roleGuard],
        data: { roles: [2] },
      },
      {
        path: 'billing-config',
        component: BillingConfigComponent,
        canActivate: [roleGuard],
        data: { roles: [2] },
      },
      {
        path: 'inventory',
        loadChildren: () => import('./pages/inventory/inventory.routes').then(m => m.INVENTORY_ROUTES),
        canActivate: [roleGuard],
        data: { roles: [2, 4] },
      },
      {
        path: 'mikrotik',
        component: MikrotikComponent,
        canActivate: [roleGuard],
        data: { roles: [2] },
      },
      {
        path: 'resumen',
        component: ResumenComponent,
        canActivate: [roleGuard],
        data: { roles: [2, 4] },
      },
      {
        path: 'crm',
        loadChildren: () => import('./crm/crm.routes').then(m => m.CRM_ROUTES),
        canActivate: [roleGuard],
        data: { roles: [2, 3] },
      },
      {
        path: 'whatsapp',
        loadChildren: () => import('./whatsapp/whatsapp.routes').then(m => m.WHATSAPP_ROUTES),
        canActivate: [roleGuard],
        data: { roles: [2] },
      },
      { path: 'perfil', component: ProfileComponent },
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: '**', component: DashboardComponent },
    ],
  },
  { path: 'login',         component: SignInComponent },
  { path: 'inicio',        component: SignInComponent },
  { path: 'register',      component: RegisterCompanyComponent },
  { path: 'confirm-email', component: ConfirmEmailComponent },
  { path: '',              redirectTo: 'inicio', pathMatch: 'full' },
];
