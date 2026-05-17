import { Component, Input, Output, EventEmitter, SimpleChanges, ViewChild,OnChanges,OnInit,AfterViewInit, ElementRef } from "@angular/core"
import type { FormGroup } from "@angular/forms"
import { MatFormField } from "@angular/material/input"
import { TranslateService } from "@ngx-translate/core"

@Component({
  selector: "app-select-form-field",
  templateUrl: "./form-select-field.component.html",
  styleUrls: ["./form-select-field.component.scss"],
  standalone:false,
})
export class FormSelectFieldComponent implements OnChanges , OnInit ,AfterViewInit{
  @Input() label = ""
  @Input() controlName = ""
  @Input() form!: FormGroup
  @Input() type = "text"
  @Input() errorMessageKey = "";
  @Input() errorMessage: string = ""
  @Input() required = false
  @Input() options: { value: string; label: string }[] = []
  @Input() ngClass: any // string | string[] | Set<string> | { [klass: string]: any } | null | undefined
  @Input() ngClassSelect:  any//string | string[] | Set<string> | { [klass: string]: any } | null | undefined
  @Input() ngStyle: any; //{ [klass: string]: any } | null | undefined
  @Input() ngStyleSelect: any;//{ [klass: string]: any } | null | undefined
  @ViewChild('formdir') formdir!: MatFormField | ElementRef;
  @Input() klass: string = '';
  @Output() selectionChange = new EventEmitter<any>()
  @Output() selectionChangeLabel = new EventEmitter<any>()
  NGFormField: string = 'NGFormField';
  constructor(private translate: TranslateService) {}
  ngAfterViewInit(): void {
    console.log(this.formdir,"formdir")

  }
  //errorMessage: string = "";

  ngOnInit() {
    if (this.errorMessageKey) {
      debugger
      // this.translate.get(this.errorMessageKey).subscribe(translatedMessage => {
      //   debugger
      //   this.errorMessage  = translatedMessage;
      // });
    }
  }
  ngOnChanges(changes: SimpleChanges): void {
    //Called before any other lifecycle hook. Use it to inject dependencies, but avoid any serious work here.
    //Add '${implements OnChanges}' to the class.
    // if (this.errorMessageKey) {
    //   debugger
    //   this.translate.get(this.errorMessageKey).subscribe(translatedMessage => {
    //     debugger
    //     this.errorMessage  = translatedMessage;
    //   });
    // }
  }

  removeSelection() {
    this.form.get(this.controlName)?.setValue(null);
    this.selectionChange.emit(null);
  }
   onSelectionChange(option: any) {
    this.selectionChange.emit(option)
    }
  onSelectionChangeLabel(option: any) {
    this.selectionChangeLabel.emit(option)
  }
}


