import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class ToasterService {

  constructor(private snackBar: MatSnackBar) { }

  showSuccess(message: string) {
    this.snackBar.open(message, 'Close', {
      duration: 2000,
      panelClass: ['success-snackbar']
    });
  }

  showError(message: string) {
    this.snackBar.open(message, 'Close', {
      duration: 2000,
      panelClass: ['error-snackbar']
    });
  }

  showInfo(message: string) {
    this.snackBar.open(message, 'Close', {
      duration: 2000,
      panelClass: ['info-snackbar']
    });
  }

  showPrompt(message: string){
    this.snackBar.open(message,'',{
      direction: 'rtl',
      duration: 5000,
      panelClass: ['info-snackbar'],
      horizontalPosition: 'center',
      politeness: 'polite',
      verticalPosition: 'top',

    })
  }
}
