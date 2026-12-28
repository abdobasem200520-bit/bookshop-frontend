import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from '../../components/general/navbar/navbar';
import { Footer } from '../../components/general/footer/footer';

@Component({
  imports: [RouterOutlet,Navbar, Footer],
  selector: 'app-auth-layout',
  styleUrl: './auth-layout.css',
  templateUrl: './auth-layout.html',
})
export class AuthLayout {}
