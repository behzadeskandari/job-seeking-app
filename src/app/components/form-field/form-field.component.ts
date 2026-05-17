import { Component, EventEmitter, Input } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { MatFormFieldAppearance } from '@angular/material/form-field';
import { Output } from '@angular/core';

@Component({
  selector: 'app-form-field',
  templateUrl: './form-field.component.html',
  standalone: false,
})
export class FormFieldComponent {
onChange($event: any) {
  var target = $event.target;
  this.onChangeEvent.emit(target.value);
}
  @Output() onChangeEvent = new EventEmitter<any>();
  @Input() label: string = '';
  @Input() controlName: string = '';
  @Input() form!: FormGroup;
  @Input() type: string = 'text';
  @Input() errorMessage: string = '';
  @Input() ngClass: string | string[] | Set<string> | { [klass: string]: any } | null = null;
  @Input() ngStyleLabel: { [klass: string]: any } | null = null;
  @Input() ngStyleInput: { [klass: string]: any } | null = null;
  @Input() ngStyleError: { [klass: string]: any } | null = null;
  @Input() ngStyleFormField: { [klass: string]: any; }|null|undefined;
  @Input() required: string | boolean = false;
  @Input() fill: MatFormFieldAppearance = 'outline';
}
