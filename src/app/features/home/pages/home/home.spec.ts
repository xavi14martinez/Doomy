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

  it('should display the marketplace introduction', () => {
    const fixture = TestBed.createComponent(Home);

    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('La tecnología que buscas.');
    expect(fixture.nativeElement.textContent).toContain('Al mejor precio.');
  });

  it('should provide links to the product catalogue', () => {
    const fixture = TestBed.createComponent(Home);

    fixture.detectChanges();

    const links = fixture.nativeElement.querySelectorAll('a[routerLink="/catalog"]');

    expect(links.length).toBeGreaterThanOrEqual(2);
  });

  it('should display the marketplace benefits', () => {
    const fixture = TestBed.createComponent(Home);

    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Descubre');
    expect(fixture.nativeElement.textContent).toContain('Compara');
    expect(fixture.nativeElement.textContent).toContain('Compra');
  });
});
