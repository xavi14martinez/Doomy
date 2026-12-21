import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { AccountSidebar } from './account-sidebar';

@Component({
  standalone: true,
  template: '',
})
class TestRoute {}

describe('AccountSidebar', () => {
  let fixture: ComponentFixture<AccountSidebar>;
  let component: AccountSidebar;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccountSidebar],
      providers: [
        provideRouter([
          { path: 'orders', component: TestRoute },
          { path: 'profile', component: TestRoute },
          { path: 'settings', component: TestRoute },
          { path: 'catalog', component: TestRoute },
        ]),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(AccountSidebar);
    component = fixture.componentInstance;
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should not render the sidebar when it is closed', () => {
    fixture.componentRef.setInput('open', false);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.account-sidebar')).toBeNull();
  });

  it('should render the current demo customer when it is open', () => {
    fixture.componentRef.setInput('open', true);
    fixture.detectChanges();

    const sidebar: HTMLElement | null = fixture.nativeElement.querySelector('.account-sidebar');
    const avatar: HTMLElement | null = fixture.nativeElement.querySelector(
      '.account-sidebar__avatar',
    );

    expect(sidebar).not.toBeNull();
    expect(sidebar?.textContent).toContain('Lucas Fernández Vidal');
    expect(sidebar?.textContent).toContain('lucas.fernandez@example.com');
    expect(avatar).not.toBeNull();
    expect(avatar?.textContent?.trim()).toBe('LF');
  });

  it('should display the account navigation options', () => {
    fixture.componentRef.setInput('open', true);
    fixture.detectChanges();

    const links = Array.from(
      fixture.nativeElement.querySelectorAll('.account-sidebar__navigation a'),
    ) as HTMLAnchorElement[];

    const navigationLabels = ['Mis pedidos', 'Mi perfil', 'Configuración'];

    for (const label of navigationLabels) {
      expect(links.some((link) => link.textContent?.includes(label))).toBe(true);
    }
  });

  it('should emit closed when the close button is clicked', () => {
    const closedSpy = vi.spyOn(component.closed, 'emit');

    fixture.componentRef.setInput('open', true);
    fixture.detectChanges();

    fixture.nativeElement.querySelector('.account-sidebar__close').click();

    expect(closedSpy).toHaveBeenCalledOnce();
  });

  it('should emit closed when the overlay is clicked', () => {
    const closedSpy = vi.spyOn(component.closed, 'emit');

    fixture.componentRef.setInput('open', true);
    fixture.detectChanges();

    fixture.nativeElement.querySelector('.account-overlay').click();

    expect(closedSpy).toHaveBeenCalledOnce();
  });

  it('should not emit closed when the sidebar content is clicked', () => {
    const closedSpy = vi.spyOn(component.closed, 'emit');

    fixture.componentRef.setInput('open', true);
    fixture.detectChanges();

    fixture.nativeElement.querySelector('.account-sidebar').click();

    expect(closedSpy).not.toHaveBeenCalled();
  });

  it('should emit closed when an account navigation link is clicked', () => {
    const closedSpy = vi.spyOn(component.closed, 'emit');

    fixture.componentRef.setInput('open', true);
    fixture.detectChanges();

    const link: HTMLAnchorElement = fixture.nativeElement.querySelector(
      '.account-sidebar__navigation a',
    );

    link.click();

    expect(closedSpy).toHaveBeenCalledOnce();
  });

  it('should link the footer action to the catalogue', () => {
    fixture.componentRef.setInput('open', true);
    fixture.detectChanges();

    const link: HTMLAnchorElement = fixture.nativeElement.querySelector(
      '.account-sidebar__footer a',
    );

    expect(link.getAttribute('href')).toBe('/catalog');
  });
});
