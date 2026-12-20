import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductFilters } from './product-filters';

describe('ProductFilters', () => {
  let fixture: ComponentFixture<ProductFilters>;
  let component: ProductFilters;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductFilters],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductFilters);
    component = fixture.componentInstance;

    // Provide categories in a deliberately unsorted order.
    fixture.componentRef.setInput('categories', [
      'beauty',
      'fragrances',
      'furniture',
      'home-decoration',
    ]);

    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should display category labels in Spanish alphabetical order', () => {
    const select: HTMLSelectElement = fixture.nativeElement.querySelector(
      '.product-list__category select',
    );

    const labels = Array.from(select.options).map((option) => option.textContent?.trim());

    expect(labels).toEqual([
      'Todas las categorías',
      'Belleza',
      'Decoración del hogar',
      'Muebles',
      'Perfumes',
    ]);
  });

  it('should preserve the original category slugs as option values', () => {
    const select: HTMLSelectElement = fixture.nativeElement.querySelector(
      '.product-list__category select',
    );

    const values = Array.from(select.options).map((option) => option.value);

    expect(values).toEqual(['', 'beauty', 'home-decoration', 'furniture', 'fragrances']);
  });

  it('should select the active category when the input is updated', () => {
    fixture.componentRef.setInput('selectedCategory', 'beauty');
    fixture.detectChanges();

    const select: HTMLSelectElement = fixture.nativeElement.querySelector(
      '.product-list__category select',
    );

    expect(select.value).toBe('beauty');
  });

  it('should preserve the selected category when options load asynchronously', () => {
    fixture.componentRef.setInput('categories', []);
    fixture.componentRef.setInput('selectedCategory', 'beauty');
    fixture.detectChanges();

    fixture.componentRef.setInput('categories', ['beauty', 'fragrances']);
    fixture.detectChanges();

    const select: HTMLSelectElement = fixture.nativeElement.querySelector(
      '.product-list__category select',
    );

    expect(select.value).toBe('beauty');
  });

  it('should select all categories when no category is active', () => {
    fixture.componentRef.setInput('selectedCategory', '');
    fixture.detectChanges();

    const select: HTMLSelectElement = fixture.nativeElement.querySelector(
      '.product-list__category select',
    );

    expect(select.value).toBe('');
  });

  it('should emit the search value when the user types', () => {
    const searchChangeSpy = vi.spyOn(component.searchChange, 'emit');
    const input: HTMLInputElement = fixture.nativeElement.querySelector(
      '.product-list__search-input',
    );

    input.value = 'phone';
    input.dispatchEvent(new Event('input'));

    expect(searchChangeSpy).toHaveBeenCalledWith('phone');
  });

  it('should emit the original category slug when a category is selected', () => {
    const categoryChangeSpy = vi.spyOn(component.categoryChange, 'emit');
    const select: HTMLSelectElement = fixture.nativeElement.querySelector(
      '.product-list__category select',
    );

    select.value = 'home-decoration';
    select.dispatchEvent(new Event('change'));

    expect(categoryChangeSpy).toHaveBeenCalledWith('home-decoration');
  });

  it('should display the current search value', () => {
    fixture.componentRef.setInput('searchTerm', 'phone');
    fixture.detectChanges();

    const input: HTMLInputElement = fixture.nativeElement.querySelector(
      '.product-list__search-input',
    );

    expect(input.value).toBe('phone');
  });

  it('should disable the category selector while a search is active', () => {
    fixture.componentRef.setInput('searchTerm', 'phone');
    fixture.detectChanges();

    const select: HTMLSelectElement = fixture.nativeElement.querySelector(
      '.product-list__category select',
    );

    expect(select.disabled).toBe(true);
    expect(fixture.nativeElement.textContent).toContain('Desactivada mientras hay búsqueda activa');
  });

  it('should disable the search and category controls when the component is disabled', () => {
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();

    const input: HTMLInputElement = fixture.nativeElement.querySelector(
      '.product-list__search-input',
    );

    const categorySelect: HTMLSelectElement = fixture.nativeElement.querySelector(
      '.product-list__category select',
    );

    const sortSelect: HTMLSelectElement = fixture.nativeElement.querySelector(
      '.product-list__sort select',
    );

    expect(input.disabled).toBe(true);
    expect(categorySelect.disabled).toBe(true);
    expect(sortSelect.disabled).toBe(true);
  });

  it('should emit the selected sorting option', () => {
    const sortChangeSpy = vi.spyOn(component.sortChange, 'emit');

    const sortSelect: HTMLSelectElement = fixture.nativeElement.querySelector(
      '.product-list__sort select',
    );

    sortSelect.value = 'price-asc';
    sortSelect.dispatchEvent(new Event('change'));

    expect(sortChangeSpy).toHaveBeenCalledWith('price-asc');
  });
});
