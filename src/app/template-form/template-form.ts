import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-template-form',
  imports: [FormsModule],
  templateUrl: './template-form.html',
  styleUrl: './template-form.css',
})
export class TemplateForm {

  usuario: any = {
    nome: "Borges",
    email: 'borges@email.com'
  }


  onSubmit(form:any) {
    console.log(form.value);

    console.log(this.usuario)
  }
}
