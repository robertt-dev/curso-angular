import { Component } from '@angular/core';

@Component({
  selector: 'app-data-bindings',
  imports: [],
  templateUrl: './data-bindings.html',
  styleUrl: './data-bindings.css',
})
export class DataBindings {

  imagem:string = 'img1.jpg';
  
  alterarImagem():void{
    this.imagem = this.imagem == 'img1.jpg' ? 'img2.jpg' : 'img1.jpg';
  }
}
