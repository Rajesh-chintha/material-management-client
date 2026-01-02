export class TextboxInput {
  label: string = '';
  isMandatory: boolean = false;
  minLength?: number;
  maxLength?: number;
  placeholder?: string;

  constructor(init?: Partial<TextboxInput>) {
    Object.assign(this, init);
  }
}