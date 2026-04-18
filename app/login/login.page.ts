import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DatabaseService } from '../database.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false,
})
export class LoginPage implements OnInit {
  email: string = '';
  password: string = '';

  private users = [
    { username: 'user1', password: '1' },
    { username: 'user2', password: '2' },
    { username: 'user3', password: '3' },
    { username: 'user4', password: '4' },
  ];

  constructor(private router: Router, private db: DatabaseService) {}

  ngOnInit() {
    if (localStorage.getItem('userActive')) {
      this.router.navigate(['/tabs/home']);
    }
  }

  async login() {
    if (!this.email || !this.password) {
      alert('Email dan password harus diisi');
      return;
    }

    try {
      const user = await this.db.users
        .where('email')
        .equals(this.email)
        .first();

      if (user && user.password === this.password) {
        console.log('Login berhasil untuk:', user.nama);

        localStorage.setItem('userActive', 'true');
        localStorage.setItem('userEmail', user.email);
        localStorage.setItem('userID', user.id?.toString() || '');
        localStorage.setItem('userName', user.nama);

        this.router.navigateByUrl('/tabs/home', { replaceUrl: true });
      } else {
        alert('Email atau password salah');
      }
    } catch (error) {
      alert('Error saat mengakses database: ' + error);
    }
  }
}
