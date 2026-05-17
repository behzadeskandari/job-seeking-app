import { Component, Input } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '@core/services/auth.service';
import { ToasterService } from '@core/services/toaster.service';
import { StorageService } from '@core/services/storage.service';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { RegisterDto } from '@app/models/auth.model';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
  standalone: false,
})
export class RegisterComponent {
  registerForm!: FormGroup;
  @Input() selectedTab!: number;
  @Input() endpoint: string = "";
  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private toasterService: ToasterService,
    private storageService: StorageService,
    private route: ActivatedRoute,
    private router: Router,
    public translate: TranslateService
  ) {

    this.initForms();
  }

  private initForms(): void {
    this.registerForm = this.fb.group({
      UserName: ['', Validators.required],
      Password: ['', Validators.required],
    });

    this.registerForm = this.fb.group(
      {
        FirstName: ['', Validators.required],
        LastName: ['', Validators.required],
        Email: ['', [Validators.required, Validators.email]],
        Password: ['', [Validators.required, Validators.minLength(6)]],
        ConfirmPassword: ['', Validators.required],
      },
      { validator: this.passwordMatchValidator }
    );

  }

  private passwordMatchValidator(g: FormGroup) {
    return g.get('Password')?.value === g.get('ConfirmPassword')?.value
      ? null
      : { mismatch: true };
  }
  onRegister(): void {
    if (this.registerForm.valid) {
      const registerDto: RegisterDto = this.registerForm.value;
      if (this.endpoint == "user-login") {
        this.authService.register(registerDto).subscribe({
          next: () => {
            this.toasterService.showSuccess('ثبت نام با موفقیت انجام شد');
            this.selectedTab = 1; // Switch to login tab
          },
          error: (error: any) => {
            this.toasterService.showError('ثبت نام با مشکل مواجه شد دوباره سعی کنید');
            console.error('Registration failed', error);
          },
        });
      } else if (this.endpoint == 'staff-login') {
        this.authService.registerStaff(registerDto).subscribe({
          next: () => {
            this.toasterService.showSuccess('ثبت نام با موفقیت انجام شد');
            this.selectedTab = 1; // Switch to login tab
          },
          error: (error: any) => {
            this.toasterService.showError('ثبت نام با مشکل مواجه شد دوباره سعی کنید');
            console.error('Registration failed', error);
          },
        });
      }

    }
  }

}
