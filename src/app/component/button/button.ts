import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-button',
  imports: [],
  templateUrl: './button.html',
  styleUrl: './button.css',
})
export class Button {
  @Input() difficultyLevel: string = '';
  @Input() cssClass: string = '';
  @Input() buttonText: string = '';

}
