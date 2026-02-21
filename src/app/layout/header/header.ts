import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
    @Input() selectedType: string = '';
    @Input() countItems: number = 0;
    @Input() total: number = 0;

}
