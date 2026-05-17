import { AuthService } from '@core/services/auth.service';
import { Component, Input, OnInit, ViewChild, HostListener } from '@angular/core';
import { MatSidenav } from '@angular/material/sidenav';
import { MatMenuModule } from '@angular/material/menu';
import { TranslateService } from '@ngx-translate/core';
import { finalize } from 'rxjs';
import * as moment from 'moment';
import * as momentJalaali from 'moment-jalaali';
import { LoaderService } from '@app/core/services/loader.service';
import { StorageService } from '@app/core/services/storage.service';
import { Role } from '@app/models/role.model';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  standalone: false,
})
export class HeaderComponent implements OnInit {
  @ViewChild('sidenav') sidenav!: MatSidenav;
  @Input('opened') opened: boolean = true;
  showCreateCompany: boolean = false;
  selectedLang = 'fa';
  toolbarDirection: 'ltr' | 'rtl' = 'rtl';
  logIn: boolean = false;
  isStaff:boolean = false;
  isUser: boolean = false;
  tests = [
    { id: 'MBTI', name: 'تست شخصیت شناسی MBTI' },
    { id: 'EmotionalIntelligence', name: 'هوش هیجانی' },
    { id: 'BigFive', name: 'پنج عامل بزرگ شخصیت' },
    { id: 'Holland', name: 'تست هالند' },
    { id: 'DISC', name: 'تست رفتارشناسی دیسک' },
    { id: 'Cognitive', name: 'تست شناختی' },
    { id: 'SJT', name: 'تست موقعیت‌های شغلی' }
  ];
  selectedTest: string | null = null;
  constructor(public translate: TranslateService,
    private _loaderService: LoaderService,
    private _storageService: StorageService,
    private _authService: AuthService,
  ) { }


  isMobileView = false;
  private mobileBreakpoint = 992; // Standard breakpoint for tablets

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.checkScreenSize();
  }
  isLoggedIn(){
    let loggedIn =  this._authService.isLoggedIn();
    this.logIn = loggedIn;
  }
  ngOnInit() {
    this.checkScreenSize();
    this.isLoggedIn();
    this.setCalendarLocale('fa');
    // this.loadRoles();
    this._authService.isLoggedIn$.subscribe((loggedIn) => {
        this.logIn = loggedIn;
        this.loadRoles();
     });
      this.checkUserStatus();
  }
  loadRoles(){
    debugger
    let role = this._authService.getRole()
    if(role == Role.Staff){
      this.isStaff = true;
      this.isUser = false;
    }
    if(role == Role.User){
      this.isUser = true;
      this.isStaff = false;
    }
  }
  private checkScreenSize() {
    this.isMobileView = window.innerWidth < this.mobileBreakpoint;
    if (!this.isMobileView && this.sidenav) {
      this.sidenav.close();
    }
  }

  public toggleTheSidenav() {
    if (this.sidenav) {
      this.sidenav.toggle();
    }
  }

  public closeSidenav() {
    if (this.sidenav) {
      this.sidenav.close();
    }
  }
  async switchLanguage(language: string) {

    this.selectedLang = language;
    this.toolbarDirection = language === 'fa' ? 'rtl' : 'ltr';
    this.translate.use(language).pipe(
      finalize(() => this._loaderService.hideLoader())
    );
    this.setCalendarLocale(language);
    await this._storageService.setItem('language', language);

  }
  setCalendarLocale(language: string) {
    this._loaderService.showLoader();
    if (language === 'fa') {
      moment.locale('fa');
      momentJalaali.loadPersian({ dialect: 'persian-modern', usePersianDigits: true });
    } else {
      moment.locale('en');
    }
    this._loaderService.hideLoader();

  }
  public checkUserStatus() {
    this._authService.checkLogin().subscribe(isLoggedIn => {
      if (isLoggedIn) {
        this._authService.getUserStatus().subscribe(status => {
          if (status.isSignedIn) {
            if (!status.hasActiveCompany) {
              // برو صفحه ثبت شرکت
              this.showCreateCompany = true;
            } else {

              this.showCreateCompany = false;
              // ادامه به ثبت شغل یا پست
            }
          } else {
            this._authService.logout();
          }
        });
      } else {
        // کاربر لاگین نیست → هدایت به لاگین
        this._authService.logout();
      }
    });
  }
}


