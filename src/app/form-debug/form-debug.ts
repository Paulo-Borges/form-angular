import { JsonPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-form-debug',
  imports: [FormsModule, JsonPipe],
  templateUrl: './form-debug.html',
  styleUrl: './form-debug.css',
})
export class FormDebug {

  form = input<any>();
}
