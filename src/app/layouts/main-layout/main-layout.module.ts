import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MainLayoutComponent } from './main-layout.component';
import { MatSidenavContent } from "@angular/material/sidenav";
import { MatToolbar } from "@angular/material/toolbar";
import { MatIcon } from "@angular/material/icon";
import { RouterOutlet } from "@angular/router";
import { MaterialModules } from './../../features/auth/material.module';



@NgModule({
  declarations: [
    MainLayoutComponent
  ],
  imports: [
  CommonModule,
    MaterialModules
]
})
export class MainLayoutModule { }
