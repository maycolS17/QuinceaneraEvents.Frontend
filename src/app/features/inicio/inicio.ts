import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { Globe } from '@primeicons/angular/globe';

@Component({
  selector: 'app-inicio',
  imports: [CardModule, ButtonModule, Globe],
  templateUrl: './inicio.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './inicio.css',
})
export class Inicio {}
