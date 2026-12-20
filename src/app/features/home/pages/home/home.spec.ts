import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Home } from './home';

describe('Home', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the component', () => {
    const fixture = TestBed.createComponent(Home);

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the general marketplace introduction', () => {
    const fixture = TestBed.createComponent(Home);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Las cosas que te gustan.');
    expect(fixture.nativeElement.textContent).toContain('En un mismo lugar.');
  });

  it('should not use technology-specific messaging as the main introduction', () => {
    const fixture = TestBed.createComponent(Home);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).not.toContain('TU TIENDA DE TECNOLOGÍA');
  });

  it('should provide a primary catalogue call to action', () => {
    const fixture = TestBed.createComponent(Home);
    fixture.detectChanges();

    const primaryLink: HTMLAnchorElement =
      fixture.nativeElement.querySelector('.home__primary-button');

    expect(primaryLink).not.toBeNull();
    expect(primaryLink.getAttribute('href')).toBe('/catalog');
  });

  it('should not display category cards on the home page', () => {
    const fixture = TestBed.createComponent(Home);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.home__categories')).toBeNull();
    expect(fixture.nativeElement.querySelector('.home__category-grid')).toBeNull();
  });

  it('should provide a link to browse the full catalogue', () => {
    const fixture = TestBed.createComponent(Home);
    fixture.detectChanges();

    const links = fixture.nativeElement.querySelectorAll('a[routerLink="/catalog"]');

    expect(links.length).toBeGreaterThan(0);
  });
});
