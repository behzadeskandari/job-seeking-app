import { LOCALE_ID, NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MaterialModules } from "./material.module";
import { MatButton } from "@angular/material/button";
import { MatGridList } from "@angular/material/grid-list";
import { TranslateModule } from "@ngx-translate/core";
import { HttpClientModule } from "@angular/common/http";
import { LoginComponent } from "./auth/login/login.component";
import { RegisterComponent } from "./auth/register/register.component";
import { TermSectionComponent } from './term-section/term-section.component';
import { ComponentsModules } from "@app/components/component.module";


const pageComponents = [
    LoginComponent,
    RegisterComponent,
    TermSectionComponent
]

@NgModule({
  declarations: [...pageComponents],
  imports: [
  CommonModule,
    ReactiveFormsModule,
    MatButton,
    MatGridList,
    MaterialModules,
    HttpClientModule,
    FormsModule,
    TranslateModule,
    ComponentsModules
],
providers:[

],
exports: [
    ...pageComponents,
]
})
export class FeatureModule {}
