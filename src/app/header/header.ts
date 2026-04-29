import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  universityName:string = "University_app";
  userName:string = "Freddy Barahona";
  active:boolean = true;
  buttonText:string = "conectado";

  dataUser(state:boolean): void{
    this.active= false;

  }
}