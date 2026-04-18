import { Component } from '@angular/core';
import { DatabaseService } from './database.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  constructor(private db: DatabaseService) {
    this.initDatabase();
  }

  async initDatabase() {
    await this.db.seedData();
  }
}
