import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductFilters } from './product-filters';

describe('ProductFilters sorting', () => {
  let fixture: ComponentFixture<ProductFilters>;
  let component: ProductFilters;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductFilters],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductFilters);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should display the rating and stock sorting options', () => {
    const select: HTMLSelectElement = fixture.nativeElement.querySelector(
      '.product-list__sort select',
    );
    const options = Array.from(select.options).map((option) => option.value);

    expect(options).toContain('rating-asc');
    expect(options).toContain('rating-desc');
    expect(options).toContain('stock-asc');
    expect(options).toContain('stock-desc');
  });

  it('should emit the selected rating sorting option', () => {
    const sortChangeSpy = vi.spyOn(component.sortChange, 'emit');
    const select: HTMLSelectElement = fixture.nativeElement.querySelector(
      '.product-list__sort select',
    );

    select.value = 'rating-desc';
    select.dispatchEvent(new Event('change'));

    expect(sortChangeSpy).toHaveBeenCalledWith('rating-desc');
  });

  it('should emit the selected stock sorting option', () => {
    const sortChangeSpy = vi.spyOn(component.sortChange, 'emit');
    const select: HTMLSelectElement = fixture.nativeElement.querySelector(
      '.product-list__sort select',
    );

    select.value = 'stock-asc';
    select.dispatchEvent(new Event('change'));

    expect(sortChangeSpy).toHaveBeenCalledWith('stock-asc');
  });
});
