import { Component } from '@angular/core';
import { TextboxInput } from '../../../globalShared/textbox-input.model';
import { GridInput } from '../../../globalShared/app-grid/grid.model';

@Component({
  selector: 'app-batch',
  templateUrl: './batch.component.html',
  styleUrls: ['./batch.component.scss'],
  standalone: false
})
export class BatchComponent {
  batchNumberConfig = new TextboxInput({
    label: 'Batch Number',
    isMandatory: true,
    placeholder: 'Enter batch number'
  });

  batchNumber = '';

  batchQuantityConfig = new TextboxInput({
    label: 'Batch Quantity',
    isMandatory: true,
    placeholder: 'Enter batch quantity'
  });

  batchQuantity = '';

  batches: any[] = [];

  gridConfig = new GridInput({
    columns: [
      { key: 'batchNumber', header: 'Batch Number' },
      { key: 'quantity', header: 'Quantity' }
    ],
    data: this.batches
  });

  add() {
    if (this.batchNumber && this.batchQuantity) {
      this.batches.push({
        batchNumber: this.batchNumber,
        quantity: this.batchQuantity
      });
      // Reset fields
      this.batchNumber = '';
      this.batchQuantity = '';
      // Update grid data
      this.gridConfig.data = [...this.batches];
    }
  }
}