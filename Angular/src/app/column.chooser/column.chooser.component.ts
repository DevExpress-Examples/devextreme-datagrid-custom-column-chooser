import {
  Component, Input, OnInit, model, signal
} from '@angular/core';
import { DxListModule, DxPopupModule } from 'devextreme-angular';
import type { Column } from '../app.service';
import { captionize } from '../utils';

@Component({
  selector: 'app-column-chooser',
  templateUrl: './column.chooser.component.html',
  styleUrls: ['./column.chooser.component.scss'],
  imports: [DxPopupModule, DxListModule],
})
export class ColumnChooserComponent implements OnInit {
  readonly visible = model(false);

  readonly columns = model<Column[]>([]);

  @Input() container = '';

  @Input() button = '';

  listDataSource: Column[] = [];

  positionOf = '';

  readonly selectedItems = signal<string[]>([]);

  cancelOptions = {
    text: 'Cancel',
    onClick: (): void => {
      this.visible.set(false);
    },
  };

  applyOptions = {
    text: 'Apply',
    onClick: (): void => {
      this.columns.update((columns) => columns.map((column) => ({
        ...column,
        visible: this.selectedItems().includes(column.dataField),
      })));
      this.visible.set(false);
    },
  };

  ngOnInit(): void {
    this.listDataSource = JSON.parse(JSON.stringify(this.columns()));
    this.positionOf = `${this.container} ${this.button}`;
    this.listDataSource.forEach((column) => {
      column.caption = captionize(column.dataField);
    });
    this.resetSelection();
  }

  resetSelection(): void {
    this.selectedItems.set(this.columns()
      .filter((column) => column.visible)
      .map((column) => column.dataField));
  }
}
