import { Component, EventEmitter, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Header } from '../header/header';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, Header],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
    @Output() typeChanged = new EventEmitter<string>();

    selectType(type: string) {
        this.typeChanged.emit(type);
    }
}
