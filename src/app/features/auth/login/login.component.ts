import { Component, computed, effect, Input, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';
import { AuthService } from '@core/services/auth.service';
import { Router } from '@angular/router';
import { ToasterService } from '@app/core/services/toaster.service';
import { LoginDto } from '@app/models/auth.model';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  standalone: false,
})
export class LoginComponent  implements OnInit {
  public loginForm!: FormGroup;
   @Input() selectedTab = 0;
   @Input() endpoint: string = "";
   role!:string;
  constructor(private fb: FormBuilder,
    private toasterService: ToasterService,
    private authService: AuthService,
    public translate: TranslateService,
    private router:Router) {

  }
  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    this.initForms();
    this.role = this.authService.getRole();
    console.log(this.endpoint,'endpoint')
  }
  initForms() {
    this.loginForm = this.fb.group({
      UserName: ['', [Validators.required, Validators.email]],
      Password: ['', Validators.required],
    });
    this.initgalib();
  }

  onLogin(): void {
    if (this.loginForm.valid) {
      const loginDto: LoginDto = this.loginForm.value;
      if (this.endpoint == 'user-login') {
        this.authService.login(loginDto).subscribe({
          next: (response: any) => {
            this.toasterService.showSuccess('ورود با موفقیت انجام شد');
            this.authService.setToken(response.items.value.jwt);
            this.router.navigate(['/user-panel']);
            this.selectedTab = 0;
          },
          error: (error: any) => {
            this.toasterService.showError('مشکل در ورود دوباره امتحان کنید');
            console.error('Login failed', error);
          },
        });
      } else if (this.endpoint == 'staff-login') {
        this.authService.loginStaff(loginDto).subscribe({
          next: (response: any) => {
            this.toasterService.showSuccess('ورود با موفقیت انجام شد');
            this.authService.setToken(response.items.value.jwt);
            this.router.navigate(['/staff-panel']);
            this.selectedTab = 0;
          },
          error: (error: any) => {
            this.toasterService.showError('مشکل در ورود دوباره امتحان کنید');
            console.error('Login failed', error);
          },
        });
      }

    }
  }
initgalib(){

    setTimeout(() =>{
      console.log(this.endpoint,'endpoint in init')
      console.log(this.role,'this.role')
      if(this.endpoint === "user-login"){
        this.authService.initgalib();
      }
    },600)
  }
}
