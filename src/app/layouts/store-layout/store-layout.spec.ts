import { By } from '@angular/platform-browser';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';

import { StoreHeader } from '../store-header/store-header';
import { StoreLayout } from './store-layout';

describe('StoreLayout', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StoreLayout],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the component', () => {
    const fixture = TestBed.createComponent(StoreLayout);

    fixture.detectChanges();

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the store brand', () => {
    const fixture = TestBed.createComponent(StoreLayout);

    fixture.detectChanges();

    // The brand link also contains the store tagline.
    expect(fixture.nativeElement.textContent).toContain('TechMarket');
  });

  it('should display the main navigation', () => {
    const fixture = TestBed.createComponent(StoreLayout);

    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('nav')).not.toBeNull();
  });

  it('should display the demo notice', () => {
    const fixture = TestBed.createComponent(StoreLayout);

    fixture.detectChanges();

    expect(fixture.nativeElement.textContent.toLowerCase()).toContain('demo');
  });

  it('should render the router outlet', () => {
    const fixture = TestBed.createComponent(StoreLayout);

    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('router-outlet')).not.toBeNull();
  });

  it('should display the footer', () => {
    const fixture = TestBed.createComponent(StoreLayout);

    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('footer')).not.toBeNull();
  });

  it('should navigate to the catalogue when a search is submitted', () => {
    const fixture = TestBed.createComponent(StoreLayout);
    const router = TestBed.inject(Router);
    const navigateSpy = vi.spyOn(router, 'navigate').mockResolvedValue(true);

    fixture.detectChanges();

    const header = fixture.debugElement.query(By.directive(StoreHeader));

    header.componentInstance.searchSubmitted.emit('gaming laptop');

    expect(navigateSpy).toHaveBeenCalledWith(['/'], {
      queryParams: { search: 'gaming laptop' },
    });
  });
});
