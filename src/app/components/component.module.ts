import { NgModule } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatIconModule, MatIcon } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import {MatInputModule} from '@angular/material/input';
import { MatFormField, MatFormFieldModule } from '@angular/material/form-field';
import { MatButton, MatButtonModule } from '@angular/material/button';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { MatMomentDateModule } from '@angular/material-moment-adapter';
import * as moment from 'moment';
import { RouterModule } from '@angular/router';
import 'moment-jalaali';
import { MatNativeDateModule, MatPseudoCheckboxModule, MatRippleModule } from '@angular/material/core';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { MatDividerModule } from '@angular/material/divider';
import { A11yModule } from '@angular/cdk/a11y';
import { MatCardModule, MatCard, MatCardContent } from '@angular/material/card';
import {MatBadgeModule} from '@angular/material/badge';
import {MatExpansionModule} from '@angular/material/expansion';
import { MatMenuModule, MatMenu } from '@angular/material/menu';
import {MatSelectModule} from '@angular/material/select';
import {MatSlideToggleModule} from '@angular/material/slide-toggle';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {MatSortModule} from '@angular/material/sort';
import {MatTableModule} from '@angular/material/table';
import { MatTabsModule, MatTabGroup, MatTab } from '@angular/material/tabs';
import {MatTooltipModule} from '@angular/material/tooltip';
import { MatTreeModule } from '@angular/material/tree';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { OverlayModule } from '@angular/cdk/overlay';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { FormFieldComponent } from './form-field/form-field.component';
import { CommonModule } from '@angular/common';
import { FormSelectFieldComponent } from './formSelect/form-select-field.component';
import { FooterComponent } from './footer/footer.component';
import { HeaderComponent } from './header/header.component';
import { UserProfileMenuComponent } from './userProfileMenu/user-profile-menu.component';
import { SearchFormHomeComponent } from './search-form-home/search-form-home.component';
import { AnimatedCounterComponent } from './animatedCounter/animated-counter.component';
import { JobTabsComponent } from './jobTabs/jobTabs.component';
import { HearthComponent } from './hearth/hearth.component';
import { SkeletonLoaderComponent } from './skeletonLoader/skeletonLoader.component';
import { LoaderComponent } from './loader/loader.component';
import { ConfirmationDialogComponent } from './confirmation-dialog/confirmation-dialog.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { MaterialModules } from '@app/features/material.module';
const modules = [
  MatSortModule,
  MatTabsModule,
  MatTooltipModule,
  MatButtonToggleModule,
  MatTreeModule,
  MatTableModule,
  OverlayModule,
  MatCardModule,
  MatSelectModule,
  MatSlideToggleModule,
  MatRippleModule,
  MatButtonModule,
  MatFormFieldModule,
  MatInputModule,
  MatFormField,
  MatMomentDateModule,
  MatPseudoCheckboxModule,
  A11yModule,
  MatDividerModule,
  MatNativeDateModule,
  ScrollingModule,
  MatSnackBarModule,
  MatExpansionModule,
  MatToolbarModule,
  MatSidenavModule,
  MatIconModule,
  MatListModule,
  MatMenuModule,
  MatBadgeModule,
  // NgSelectModule,
  MatProgressSpinnerModule
];
const components = [
    FormFieldComponent,
    FormSelectFieldComponent,
    FooterComponent,
    HeaderComponent,
    UserProfileMenuComponent,
    SearchFormHomeComponent,
    AnimatedCounterComponent,
    JobTabsComponent,
    HearthComponent,
    SkeletonLoaderComponent,
    LoaderComponent,
    ConfirmationDialogComponent,
    NotFoundComponent
  ];


@NgModule({
  declarations: [
    ...components
  ],
  imports: [
    MatButton,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    TranslateModule,
    MaterialModules
],

  providers: [
    provideAnimationsAsync()
  ],
  exports: [
    ...components
  ],
  bootstrap: []
})
export class ComponentsModules { }
