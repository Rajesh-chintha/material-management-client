export class GridInput {
  columns: { key: string, header: string }[] = [];
  data: any[] = [];

  constructor(init?: Partial<GridInput>) {
    Object.assign(this, init);
  }
}