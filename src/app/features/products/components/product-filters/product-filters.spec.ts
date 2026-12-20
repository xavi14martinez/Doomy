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

    // Provide representative catalogue data for the component tests.
    fixture.componentRef.setInput('categories', ['beauty', 'fragrances', 'furniture']);
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should display the available categories', () => {
    const select: HTMLSelectElement = fixture.nativeElement.querySelector(
      '.product-list__category-select',
    );
    const options = Array.from(select.options).map((option) => option.textContent?.trim() ?? '');

    expect(options).toContain('beauty');
    expect(options).toContain('fragrances');
    expect(options).toContain('furniture');
  });

  it('should select the active category when the input is updated', () => {
    fixture.componentRef.setInput('selectedCategory', 'beauty');
    fixture.detectChanges();

    const select: HTMLSelectElement = fixture.nativeElement.querySelector(
      '.product-list__category-select',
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
      '.product-list__category-select',
    );

    expect(select.value).toBe('beauty');
  });

  it('should select all categories when no category is active', () => {
    fixture.componentRef.setInput('selectedCategory', '');
    fixture.detectChanges();

    const select: HTMLSelectElement = fixture.nativeElement.querySelector(
      '.product-list__category-select',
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

  it('should emit the selected category', () => {
    const categoryChangeSpy = vi.spyOn(component.categoryChange, 'emit');
    const select: HTMLSelectElement = fixture.nativeElement.querySelector(
      '.product-list__category-select',
    );

    select.value = 'beauty';
    select.dispatchEvent(new Event('change'));

    expect(categoryChangeSpy).toHaveBeenCalledWith('beauty');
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
      '.product-list__category-select',
    );

    expect(select.disabled).toBe(true);
    expect(fixture.nativeElement.textContent).toContain('Desactivada mientras hay búsqueda activa');
  });

  it('should disable both controls when the component is disabled', () => {
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();

    const input: HTMLInputElement = fixture.nativeElement.querySelector(
      '.product-list__search-input',
    );
    const select: HTMLSelectElement = fixture.nativeElement.querySelector(
      '.product-list__category-select',
    );

    expect(input.disabled).toBe(true);
    expect(select.disabled).toBe(true);
  });
});
