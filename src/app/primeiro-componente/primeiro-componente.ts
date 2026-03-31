import { Component } from '@angular/core';

@Component({
  selector: 'app-primeiro-componente',  //nome do componente
  imports: [],
  templateUrl: './primeiro-componente.html',
  styleUrl: './primeiro-componente.css',
})
export class PrimeiroComponente {
  nome:string = 'Robertt';
  media:number = 8;
  pessoa = {
    nome: 'Robertt',
    idade: 23
  }

  mensagem():string{
    return 'Hello World';
  }
}
