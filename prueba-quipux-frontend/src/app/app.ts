import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  imports: [RouterLink, RouterOutlet, NgIf],
})
export class App {
  get token() { return localStorage.getItem('token'); }
  logout() { localStorage.removeItem('token'); }
}
