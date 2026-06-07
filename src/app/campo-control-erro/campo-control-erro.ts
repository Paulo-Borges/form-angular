import { Component, input } from '@angular/core';

@Component({
  selector: 'app-campo-control-erro',
  imports: [],
  templateUrl: './campo-control-erro.html',
  styleUrl: './campo-control-erro.css',
})
export class CampoControlErro {


  mostrarErro = input<boolean>()
  msgErro = input<string>()
}
