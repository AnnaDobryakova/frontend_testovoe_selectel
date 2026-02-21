import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Header } from '../layout/header/header';
import { Sidebar } from '../layout/sidebar/sidebar';
import { MatCheckboxModule } from '@angular/material/checkbox';
import menuData from '../../assets/menu-data.json';

@Component({
  selector: 'app-menu-component',
  standalone: true,
  imports: [CommonModule, Header, Sidebar, MatCheckboxModule],
  templateUrl: './menu-component.html',
  styleUrl: './menu-component.css'
})
export class MenuComponent {
  selectedType = 'Тип 1';

  total = 0;
  countItems = 0;

  items = menuData.types.find(type => type.name === this.selectedType)?.items ?? [];

  changeType(type: string) {
    this.selectedType = type;
    this.items = menuData.types.find(type => type.name === this.selectedType)?.items ?? [];
    this.changeItems();
  }

  onItemChecked(item: any, checked: boolean) {
    item.checked = checked;
    this.changeItems();
  }  

  changeItems() {
    this.total = 0;
    this.countItems = 0;
    for(const item of this.items) {
      if (item.checked) {
        this.countItems++;
        this.total += item.price;
      }
    }
  }
}
