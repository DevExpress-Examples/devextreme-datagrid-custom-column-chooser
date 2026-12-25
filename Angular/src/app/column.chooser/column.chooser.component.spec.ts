import { TestBed } from '@angular/core/testing';
import { ColumnChooserComponent } from './column.chooser.component';

describe('Column.ChooserComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ColumnChooserComponent],
    })
      .compileComponents();
  });

  it('should render the DevExtreme widget', () => {
    const fixture = TestBed.createComponent(ColumnChooserComponent);
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('.dx-widget')).toBeTruthy();
  });
});
