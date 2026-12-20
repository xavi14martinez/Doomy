import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { StoreHeader } from './store-header';

describe('StoreHeader', () => {
  let fixture: ComponentFixture<StoreHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StoreHeader],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(StoreHeader);
    fixture.detectChanges();
  });

  /**
   * Verifies that the header can be instantiated successfully.
   */
  it('should create the component', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  /**
   * Verifies that the marketplace brand links to the home page.
   */
  it('should display the marketplace brand', () => {
    const brand = fixture.nativeElement.querySelector('.store-header__brand');

    expect(brand).not.toBeNull();
    expect(brand.textContent).toContain('TechMarket');
  });

  /**
   * Verifies that the primary navigation provides access to the catalog.
   */
  it('should display the catalog navigation link', () => {
    const navigationLink = fixture.nativeElement.querySelector('.store-header__navigation a');

    expect(navigationLink).not.toBeNull();
    expect(navigationLink.textContent.trim()).toBe('Catalog');
  });

  /**
   * Verifies that the search form is accessible and available.
   */
  it('should display the product search form', () => {
    const searchForm = fixture.nativeElement.querySelector('.store-header__search');
    const searchInput = fixture.nativeElement.querySelector('#store-search');

    expect(searchForm).not.toBeNull();
    expect(searchInput).not.toBeNull();
    expect(searchInput.getAttribute('type')).toBe('search');
  });

  /**
   * Verifies that typing updates the component search state.
   */
  it('should update the search term when the user types', () => {
    const searchInput: HTMLInputElement = fixture.nativeElement.querySelector('#store-search');

    searchInput.value = 'laptop';
    searchInput.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(fixture.componentInstance['searchTerm']()).toBe('laptop');
  });

  /**
   * Verifies that submitting a valid search emits the trimmed search term.
   */
  it('should emit the search term when the form is submitted', () => {
    const searchInput: HTMLInputElement = fixture.nativeElement.querySelector('#store-search');
    const searchForm: HTMLFormElement =
      fixture.nativeElement.querySelector('.store-header__search');

    const searchSpy = vi.spyOn(fixture.componentInstance.searchSubmitted, 'emit');

    searchInput.value = '  gaming laptop  ';
    searchInput.dispatchEvent(new Event('input'));
    searchForm.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));

    expect(searchSpy).toHaveBeenCalledOnce();
    expect(searchSpy).toHaveBeenCalledWith('gaming laptop');
  });

  /**
   * Verifies that empty searches are ignored.
   */
  it('should not emit an empty search term', () => {
    const searchForm: HTMLFormElement =
      fixture.nativeElement.querySelector('.store-header__search');

    const searchSpy = vi.spyOn(fixture.componentInstance.searchSubmitted, 'emit');

    searchForm.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));

    expect(searchSpy).not.toHaveBeenCalled();
  });
});
