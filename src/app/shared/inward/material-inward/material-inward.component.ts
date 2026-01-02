import { Component } from '@angular/core';
import { DropdownInput } from '../../../globalShared/dropdown-input.model';
import { TextboxInput } from '../../../globalShared/textbox-input.model';
import { Subscription } from 'rxjs';
import { InwardApiService } from '../inward.apiService';
import { ApiService } from '../../../services/api.service';

@Component({
  selector: 'app-material-inward',
  templateUrl: './material-inward.component.html',
  styleUrls: ['./material-inward.component.scss'],
  standalone: false
})
export class MaterialInwardComponent {
  materialConfig = new DropdownInput({label: 'Material',isMandatory: true});

  materials = [
    { value: 1, label: 'Material A' },
    { value: 2, label: 'Material B' },
    { value: 3, label: 'Material C' }
  ];

  selectedMaterial: any;
  quantityConfig = new TextboxInput({label: 'Quantity',isMandatory: true,placeholder: 'Enter quantity'});
  quantity = '';

  subscription$!: Subscription;
  constructor(private _invSer: InwardApiService, private _api: ApiService) { }

  ngAfterViewInit(): void {
    this.subscription$.add(
      this._api.apiSubject.subscribe((res: any) => {
        if (res.purpose === 'getMaterials') {
          this.materials = res.result 
        }
      })
    );

    this._invSer.getMaterials();
    
  }


  onSelectMaterial(event: any) {
    this.selectedMaterial = event;
  }

  save() {
    console.log('Saving:', { material: this.selectedMaterial, quantity: this.quantity });
    // Implement save logic here
  }
}