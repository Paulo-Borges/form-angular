import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FormDebug } from '../form-debug/form-debug';
import { CommonModule } from '@angular/common';
import { CampoControlErro } from '../campo-control-erro/campo-control-erro';
import { HttpClient } from '@angular/common/http';
// import { NgClass } from "../../../node_modules/@angular/common/types/_common_module-chunk";

@Component({
  selector: 'app-template-form',
  imports: [FormsModule, FormDebug, CommonModule, CampoControlErro ],
  templateUrl: './template-form.html',
  styleUrl: './template-form.css',
})
export class TemplateForm {

  usuario: any = {
    nome: null,
    email: null,
    numero: null
  }


  constructor(private http: HttpClient) {}


  onSubmit(form:any) {
    console.log(form);

    // console.log(this.usuario)

    // this.http.post('enderecaoServer/formUsuario', JSON.stringify(form.value))
    // .subscribe((dados: any) => console.log(dados));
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

  consultaCEP(cep:any, f:any) {
    cep = cep.replace(/\D/g, '');
    if (cep != '') {
      var validacep = /^[0-9]{8}$/;

      if(validacep.test(cep)) {


        this.http.get(`//viacep.com.br/ws/${cep}/json`)
        .subscribe({
          next: (dados: any) => {
            this.populaDadosForm(dados, f);
            // Aqui você pode preencher o seu formulário, ex:
            // this.populaDadosForm(dados);
          },
          error: (erro) => {
            console.error('Erro ao buscar o CEP:', erro);
          }
        });
      }
    }
  }

  populaDadosForm(dados:any, formulario:any) {
    // formulario.setValue({
    //   nome: formulario.value.nome,
    //   email: formulario.value.email,
    //   endereco: {
    //     cep: dados.cep,
    //     numero: dados.gia,
    //    complemento: dados.complemento,
    //     rua: dados.logradouro,
    //   bairro: dados.bairro,
    //   cidade: dados.localidade,
    //   estado: dados.uf,
    //   }
    // });

    formulario.form.patchValue({
      endereco: {
        cep: dados.cep,
       complemento: dados.complemento,
        rua: dados.logradouro,
      bairro: dados.bairro,
      cidade: dados.localidade,
      estado: dados.uf,
      }
    });
    // console.log(form)
  }

  resetaDadosForm(formulario:any) {
    formulario.form.patchValue({
ndereco: {
        cep: null,
       complemento: null,
        rua: null,
      bairro: null,
      cidade: null,
      estado: null,
      }
    });
  }

}
