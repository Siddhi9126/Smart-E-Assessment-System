
import { Routes } from '@angular/router';
import { Register } from './register/register';
import { Login } from './login/login';
import { Assessment } from './assessment/assessment';
import { Instructions } from './instructions/instructions';
import { Questions } from './questions/questions';
import { Result } from './result/result';
import { Admin } from './admin/admin';
import { Dashboard } from './dashboard/dashboard';
import { ManageQuestions } from './manage-questions/manage-questions';
import { Users } from './users/users';
import { ManageAssessments } from './manage-assessments/manage-assessments';
import { ReportsDashboard } from './reports-dashboard/reports-dashboard';
import { ReportDetails } from './report-details/report-details';
import { DigitalVita } from './digital-vita/digital-vita';
import { ChooseLogin } from './choose-login/choose-login';

export const routes: Routes = [
  { path: '', component: DigitalVita },
  { path: 'choose-login', component: ChooseLogin },
  { path: 'register', component: Register },
  { path: 'login', component: Login },
  { path: 'assessment', component: Assessment },
  { path: 'instructions', component: Instructions },
  { path: 'questions', component: Questions },
  { path: 'result', component: Result },
  { path: 'admin', component: Admin },
  { path: 'dashboard', component: Dashboard },
  { path: 'manage-questions', component: ManageQuestions },
  { path: 'users', component: Users },
  { path: 'manage-assessments', component: ManageAssessments },
  { path: 'reports-dashboard', component: ReportsDashboard },
  { path: 'reports/:reportName', component: ReportDetails }
];
