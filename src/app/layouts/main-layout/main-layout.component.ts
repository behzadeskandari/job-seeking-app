import { Component } from '@angular/core';
import { MatMenuPanel } from '@angular/material/menu';

@Component({
  selector: 'app-main-layout',
  standalone: false,
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.scss'
})
export class MainLayoutComponent {
  userMenu!: MatMenuPanel<any>|null;

  ngOnInit(): void {
    this.userMenu?.lazyContent?.attach(
      'test',
    );
  }

}
