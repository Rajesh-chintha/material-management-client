import { Component, Input, OnInit } from '@angular/core';
import { GridInput } from './grid.model';

@Component({
  selector: 'app-grid',
  templateUrl: './app-grid.component.html',
  styleUrls: ['./app-grid.component.scss'],
  standalone: false
})
export class AppGridComponent implements OnInit {
  @Input() config: GridInput = new GridInput();

  displayedColumns: string[] = [];

  ngOnInit() {
    this.displayedColumns = this.config.columns.map(c => c.key);
  }
}