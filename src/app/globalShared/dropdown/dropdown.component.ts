import { Component, Input, Output, EventEmitter } from '@angular/core';
import { DropdownInput } from './dropdown.model';

@Component({
  selector: 'app-dropdown',
  templateUrl: './dropdown.component.html',
  styleUrls: ['./dropdown.component.scss']
})
export class DropdownComponent {
  @Input() config: DropdownInput = new DropdownInput();
  @Output() selectionChange = new EventEmitter<any>();
  @Input() dropdownList: { value: any, label: string }[] = [];
  @Input() selectedValue: any;

  isOpen = false;

  toggleDropdown() {
    this.isOpen = !this.isOpen;
  }

  selectOption(option: { value: any, label: string }) {
    this.selectedValue = option.value;
    this.selectionChange.emit(option.value);
    this.isOpen = false;
  }

  getSelectedLabel(): string {
    const selected = this.dropdownList.find(o => o.value === this.selectedValue);
    return selected ? selected.label : 'Select...';
  }
}