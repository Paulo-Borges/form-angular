import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './data-form.html',
  styleUrl: './data-form.css',
})
export class DataForm implements OnInit {

formulario!: FormGroup;


constructor(private formBuilder: FormBuilder){}


ngOnInit(): void {
  // this.formulario = new FormGroup({
  //   nome: new FormControl(null),
  //   email: new FormControl(null)
  // });

  this.formulario = this.formBuilder.group({
    nome: [null],
    email: [null]
  })
}

}
