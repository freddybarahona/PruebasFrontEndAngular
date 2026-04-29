import { Component } from '@angular/core';

@Component({
  selector: 'app-main-component',
  imports: [],
  templateUrl: './main-component.html',
  styleUrl: './main-component.scss',
})

interface Materia { 
    nombre: string; 
    creditos: number; 
    aprobada: boolean; 
  }

export class MainComponent{ 

  busqueda: string = ''; 
  creditos: number = 45; 
  materias: Materia[] = [ 
    { nombre: 'Cálculo',       creditos: 4, aprobada: true  }, 
    { nombre: 'Física',        creditos: 4, aprobada: false }, 
    { nombre: 'Programación',  creditos: 3, aprobada: true  }, 
    { nombre: 'Base de Datos', creditos: 3, aprobada: false }, 
    { nombre: 'Inglés',        creditos: 2, aprobada: true  }, 
  ];
}




