export class DropdownInput {
  label: string = '';
  isMandatory: boolean = false;
  minLength?: number;

  constructor(init?: Partial<DropdownInput>) {
    Object.assign(this, init);
  }
}