import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, expect, it, vi } from 'vitest';

import { OrderHistoryPagination } from './order-history-pagination';

describe('OrderHistoryPagination', () => {
  let fixture: ComponentFixture<OrderHistoryPagination>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrderHistoryPagination],
    }).compileComponents();

    fixture = TestBed.createComponent(OrderHistoryPagination);
    fixture.componentRef.setInput('currentPage', 1);
    fixture.componentRef.setInput('totalPages', 3);
    fixture.detectChanges();
  });

  it('should display the current page and total pages', () => {
    expect(fixture.nativeElement.textContent).toContain('Página 1 de 3');
  });

  it('should disable the previous button on the first page', () => {
    const buttons = fixture.nativeElement.querySelectorAll('button');

    expect(buttons[0].disabled).toBe(true);
    expect(buttons[1].disabled).toBe(false);
  });

  it('should disable the next button on the last page', () => {
    fixture.componentRef.setInput('currentPage', 3);
    fixture.detectChanges();

    const buttons = fixture.nativeElement.querySelectorAll('button');

    expect(buttons[0].disabled).toBe(false);
    expect(buttons[1].disabled).toBe(true);
  });

  it('should emit previous when the previous button is clicked', () => {
    fixture.componentRef.setInput('currentPage', 2);
    fixture.detectChanges();

    const emit = vi.spyOn(fixture.componentInstance.previous, 'emit');

    fixture.nativeElement.querySelectorAll('button')[0].click();

    expect(emit).toHaveBeenCalledOnce();
  });

  it('should emit next when the next button is clicked', () => {
    const emit = vi.spyOn(fixture.componentInstance.next, 'emit');

    fixture.nativeElement.querySelectorAll('button')[1].click();

    expect(emit).toHaveBeenCalledOnce();
  });
});
