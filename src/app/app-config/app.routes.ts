import { Routes } from '@angular/router';
import { AuthGuard } from './auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'profile',
    pathMatch: 'full'
  },
  {
    path: 'profile',
    loadComponent: () =>
      import('../components/profile/profile.component').then(
        (module) => module.ProfileComponent,
      ),
    canActivate: [AuthGuard]
  },
  {
    path: 'patients',
    loadComponent: () =>
      import('../components/patient/patientSearch/patientSearch.component').then(
        (module) => module.default,
      ),
  },
  {
    path: 'patient/detail/:id',
    loadComponent: () =>
      import('../components/patient/patientDetails/patientDetails.component').then(
        (module) => module.default,
      ),
  },
  {
    path: 'patient/new',
    loadComponent: () =>
      import('../components/patient/patientRegistration/patientRegistration.component').then(
        (module) => module.default,
      ),
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('../components/dashboard/dashboard.component').then(
        (module) => module.default,
      ),
  },
  {
    path: 'appointments',
    loadComponent: () =>
      import('../components/appointments/appointments.component').then(
        (module) => module.default,
      ),
  },
  {
    path: 'appointments/new',
    loadComponent: () =>
      import('../components/appointmentScheduling/appointmentScheduling.component').then(
        (module) => module.default,
      ),
  },
  {
    path: 'patient/detail/:id',
    loadComponent: () =>
      import('../components/patient/patientDetails/patientDetails.component').then(
        (module) => module.default,
      ),
  },
  {
    path: 'users',
    loadComponent: () =>
      import('../components/dashboard/dashboard.component').then(
        (module) => module.default,
      ),
  },
  {
    path: 'reports',
    loadComponent: () =>
      import('../components/dashboard/dashboard.component').then(
        (module) => module.default,
      ),
  },
  {
    path: 'settings',
    loadComponent: () =>
      import('../components/dashboard/dashboard.component').then(
        (module) => module.default,
      ),
  },
  {
    path:'calendar',
    loadComponent: () =>
      import('../utils/calendar/calendar.component').then(
        (module) => module.default,
      ),
  },
  {
    path:'ccd',
    loadComponent: () =>
      import('../utils/calendarMultiDate/calendarMultiDate.component').then(
        (module) => module.default,
      ),
  },


  // {
  //   path: 'patient-registration',
  //   component: PatientRegistration,
  //   resolve: {
  //     lookups: LookupResolver
  //   }
  // }
];