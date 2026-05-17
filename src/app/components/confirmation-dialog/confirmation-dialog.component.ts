import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-confirmation-dialog',
  standalone:false,
  templateUrl: './confirmation-dialog.component.html',
  styleUrl: './confirmation-dialog.component.scss'
})
export class ConfirmationDialogComponent implements OnInit {
  constructor(public dialogRef: MatDialogRef<ConfirmationDialogComponent>) { }
  ngOnInit(): void {

  }
  predefined: { name : string }[] = [
    {"name": "بله"},
    {"name": "خیر"}
  ];

  addSelected(name: string) {
    console.log(name, 'name');
      var pre = this.predefined.find(x => x.name === name)!.name = name;
      console.log(pre, 'pre');
      if(name == 'بله') {
        this.dialogRef.close(true);
      }else{
         this.dialogRef.close(false);
      }
  }
  public get message (): string {
    return 'از بین گزینه های زیر انتخاب کنید:'
  }
  public get continue (): string {
    return 'آیا میخواهید ادامه دهید؟'
  }
    isSelected(pre: string): boolean {
    return this.predefined.some(b => b.name === pre);
  }


  accept(): void {
    this.dialogRef.close(true);
  }

  reject(): void {
    this.dialogRef.close(false);
  }
}
