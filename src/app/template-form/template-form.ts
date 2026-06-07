import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FormDebug } from '../form-debug/form-debug';
import { CommonModule } from '@angular/common';
import { CampoControlErro } from '../campo-control-erro/campo-control-erro';
// import { NgClass } from "../../../node_modules/@angular/common/types/_common_module-chunk";

@Component({
  selector: 'app-template-form',
  imports: [FormsModule, FormDebug, CommonModule, CampoControlErro],
  templateUrl: './template-form.html',
  styleUrl: './template-form.css',
})
export class TemplateForm {

  usuario: any = {
    nome: null,
    email: null,
    numero: null
  }


  onSubmit(form:any) {
    console.log(form);

    // console.log(this.usuario)
  }

  verificaValidTouched(campo:any){
    return !campo.valid && campo.touched;
  }

  aplicaCssErro(campo:any) {
    return {
      
        'has-error': this.verificaValidTouched(campo),
        'has-feedback': this.verificaValidTouched(campo)

    }
  }


}
