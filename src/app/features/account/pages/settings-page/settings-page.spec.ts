import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { SettingsPage } from './settings-page';

describe('SettingsPage', () => {
  let fixture: ComponentFixture<SettingsPage>;

  beforeEach(async () => {
    localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [SettingsPage],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(SettingsPage);
    fixture.detectChanges();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should create the page', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the communication preferences', () => {
    expect(fixture.nativeElement.textContent).toContain('Preferencias de comunicación');
    expect(fixture.nativeElement.textContent).toContain('Actualizaciones de pedidos');
    expect(fixture.nativeElement.textContent).toContain('Ofertas y novedades');
  });

  it('should enable order updates by default', () => {
    const checkbox: HTMLInputElement = fixture.nativeElement.querySelector('#order-updates');

    expect(checkbox.checked).toBe(true);
  });

  it('should disable promotional emails by default', () => {
    const checkbox: HTMLInputElement = fixture.nativeElement.querySelector('#promotional-emails');

    expect(checkbox.checked).toBe(false);
  });

  it('should persist communication preferences when changed', () => {
    const checkbox: HTMLInputElement = fixture.nativeElement.querySelector('#promotional-emails');

    checkbox.checked = true;
    checkbox.dispatchEvent(new Event('change', { bubbles: true }));
    fixture.detectChanges();

    const storedPreferences = JSON.parse(localStorage.getItem('doomy-settings') ?? '{}');

    expect(storedPreferences.promotionalEmails).toBe(true);
    expect(storedPreferences.orderUpdates).toBe(true);
  });

  it('should restore previously saved preferences', async () => {
    localStorage.setItem(
      'doomy-settings',
      JSON.stringify({
        orderUpdates: false,
        promotionalEmails: true,
      }),
    );

    const restoredFixture = TestBed.createComponent(SettingsPage);
    restoredFixture.detectChanges();

    const orderUpdates: HTMLInputElement =
      restoredFixture.nativeElement.querySelector('#order-updates');

    const promotionalEmails: HTMLInputElement =
      restoredFixture.nativeElement.querySelector('#promotional-emails');

    expect(orderUpdates.checked).toBe(false);
    expect(promotionalEmails.checked).toBe(true);

    restoredFixture.destroy();
  });

  it('should use default preferences when stored settings are invalid', () => {
    localStorage.setItem('doomy-settings', '{invalid-json');

    const restoredFixture = TestBed.createComponent(SettingsPage);
    restoredFixture.detectChanges();

    const orderUpdates: HTMLInputElement =
      restoredFixture.nativeElement.querySelector('#order-updates');

    const promotionalEmails: HTMLInputElement =
      restoredFixture.nativeElement.querySelector('#promotional-emails');

    expect(orderUpdates.checked).toBe(true);
    expect(promotionalEmails.checked).toBe(false);

    restoredFixture.destroy();
  });

  it('should provide links to the profile and order history', () => {
    const profileLink: HTMLAnchorElement = fixture.nativeElement.querySelector(
      '.settings-page__profile-link',
    );

    const accountLink: HTMLAnchorElement =
      fixture.nativeElement.querySelector('a[href="/profile"]');

    const ordersLink: HTMLAnchorElement = fixture.nativeElement.querySelector('a[href="/orders"]');

    expect(profileLink.getAttribute('href')).toBe('/profile');
    expect(accountLink).not.toBeNull();
    expect(ordersLink).not.toBeNull();
  });

  it('should explain that notifications are not sent by the demo account', () => {
    expect(fixture.nativeElement.textContent).toContain(
      'no envía correos ni notificaciones reales',
    );
  });
});
