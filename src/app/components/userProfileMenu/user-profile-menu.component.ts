import { Component, Input,OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
;
import { AuthService } from '@core/services/auth.service';
import { StorageService } from '@app/core/services/storage.service';
@Component({
  selector: 'app-user-profile-menu',
  standalone: false,
  templateUrl: './user-profile-menu.component.html',
  styleUrls: ['./user-profile-menu.component.scss'],
})
export class UserProfileMenuComponent implements OnInit  {
  @Input() userName = '';
  notificationCount = 3;
  isLoggedIn = false; // You can set this based on your auth service
  token!: any;
  constructor(
    private router: Router,
    public translate: TranslateService,
    private storageService: StorageService,
    private authService: AuthService,
  ) {

  }

  async ngOnInit(): Promise<void> {
    await this.loadToken();
  }
  // async ngAfterViewInit(): Promise<void> {
  //   //Called after ngAfterContentInit when the component's view has been initialized. Applies to components only.
  //   //Add 'implements AfterViewInit' to the class.
  //   await this.loadToken();
  // }

  async loadToken(){
    debugger

    this.authService.token$.subscribe((token: any) => {
      debugger
      if (token) {
        debugger
        this.token = token;
      }
    });
    // let token = await this.authService.loadToken();
    //let token = await this.storageService.getItem('token');

  }

  navigateTo(route: string): void {
    this.router.navigate([route]);
  }

  logout(): void {
    // Implement logout logic here
    console.log('Logging out...');
    this.authService.logout();
    this.token = null;

  }
}
