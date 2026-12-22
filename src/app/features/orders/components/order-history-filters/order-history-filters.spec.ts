import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { OrderHistoryFilters } from './order-history-filters';

describe('OrderHistoryFilters', () => {
  let fixture: ComponentFixture<OrderHistoryFilters>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrderHistoryFilters],
    }).compileComponents();

    fixture = TestBed.createComponent(OrderHistoryFilters);
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should emit the search term', () => {
    const emit = vi.fn();
    fixture.componentInstance.searchChange.subscribe(emit);

    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
    input.value = 'smartphone';
    input.dispatchEvent(new Event('input'));

    expect(emit).toHaveBeenCalledWith('smartphone');
  });

  it('should emit the selected status', () => {
    const emit = vi.fn();
    fixture.componentInstance.statusChange.subscribe(emit);

    const select: HTMLSelectElement = fixture.nativeElement.querySelectorAll('select')[0];
    select.value = 'delivered';
    select.dispatchEvent(new Event('change'));

    expect(emit).toHaveBeenCalledWith('delivered');
  });

  it('should emit the selected sorting option', () => {
    const emit = vi.fn();
    fixture.componentInstance.sortChange.subscribe(emit);

    const select: HTMLSelectElement = fixture.nativeElement.querySelectorAll('select')[1];
    select.value = 'total-desc';
    select.dispatchEvent(new Event('change'));

    expect(emit).toHaveBeenCalledWith('total-desc');
  });

  it('should show the reset button when filters are active', () => {
    fixture.componentRef.setInput('searchTerm', 'phone');
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Limpiar filtros');
  });

  it('should emit the reset event', () => {
    const emit = vi.fn();
    fixture.componentInstance.clearFilters.subscribe(emit);

    fixture.componentRef.setInput('selectedStatus', 'delivered');
    fixture.detectChanges();

    const button: HTMLButtonElement = fixture.nativeElement.querySelector(
      '.order-history-filters__reset',
    );
    button.click();

    expect(emit).toHaveBeenCalledOnce();
  });

  it('should hide the reset button when no filters are active', () => {
    expect(fixture.nativeElement.querySelector('.order-history-filters__reset')).toBeNull();
  });
});
