import { Component, inject, signal } from '@angular/core';
import { DxDataGridModule } from 'devextreme-angular';
import type { DxDataGridTypes } from 'devextreme-angular/ui/data-grid';
import { type Customer, Service } from './app.service';
import { ColumnChooserComponent } from './column.chooser/column.chooser.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  providers: [Service],
  imports: [DxDataGridModule, ColumnChooserComponent],
})
export class AppComponent {
  private readonly service = inject(Service);

  customers: Customer[] = this.service.getCustomers();

  readonly columns = signal(this.service.getColumns());

  readonly isColumnChooserVisible = signal(false);

  onToolbarPreparing(e: DxDataGridTypes.ToolbarPreparingEvent): void {
    e.toolbarOptions?.items?.push({
      widget: 'dxButton',
      options: {
        elementAttr: {
          id: 'myColumnChooser',
        },
        icon: 'columnchooser',
        onClick: (): void => {
          this.isColumnChooserVisible.set(true);
        },
      },
      location: 'after',
    });
  }
}
