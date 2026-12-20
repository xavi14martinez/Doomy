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

  it('should display different marketplace categories', () => {
    const fixture = TestBed.createComponent(Home);
    fixture.detectChanges();

    const categories = fixture.nativeElement.querySelectorAll('.home__category');

    expect(categories.length).toBe(6);
    expect(fixture.nativeElement.textContent).toContain('Belleza');
    expect(fixture.nativeElement.textContent).toContain('Hogar');
    expect(fixture.nativeElement.textContent).toContain('Moda');
    expect(fixture.nativeElement.textContent).toContain('Tecnología');
    expect(fixture.nativeElement.textContent).toContain('Deporte');
    expect(fixture.nativeElement.textContent).toContain('Alimentación');
  });

  it('should navigate category cards to the catalogue with the matching category', () => {
    const fixture = TestBed.createComponent(Home);
    fixture.detectChanges();

    const beautyLink: HTMLAnchorElement =
      fixture.nativeElement.querySelector('.home__category--beauty');

    expect(beautyLink.getAttribute('href')).toContain('/catalog');
    expect(beautyLink.getAttribute('href')).toContain('category=beauty');
  });

  it('should provide a link to browse the full catalogue', () => {
    const fixture = TestBed.createComponent(Home);
    fixture.detectChanges();

    const links = fixture.nativeElement.querySelectorAll('a[routerLink="/catalog"]');

    expect(links.length).toBeGreaterThan(0);
  });
});
