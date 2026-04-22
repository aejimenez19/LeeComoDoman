import { Routes } from '@angular/router';
import { WordsComponent } from './words/words.component';
import { SessionComponent } from './session/session.component';

export const routes: Routes = [
  { path: '', redirectTo: 'words', pathMatch: 'full' },
  { path: 'words', component: WordsComponent },
  { path: 'session', component: SessionComponent }
];