import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { ProfilePage } from './profile-page';

describe('ProfilePage', () => {
  let fixture: ComponentFixture<ProfilePage>;

  beforeEach(async () => {
    localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [ProfilePage],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ProfilePage);
    fixture.detectChanges();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should create the page', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the personal information section', () => {
    expect(fixture.nativeElement.textContent).toContain('Datos personales');
    expect(fixture.nativeElement.textContent).toContain('Correo electrónico');
  });

  it('should display the default delivery address section', () => {
    expect(fixture.nativeElement.textContent).toContain('Dirección predeterminada');
    expect(fixture.nativeElement.textContent).toContain('Código postal');
  });

  it('should initialize the form with the demo customer information', () => {
    const firstName: HTMLInputElement = fixture.nativeElement.querySelector('[name="firstName"]');

    const lastName: HTMLInputElement = fixture.nativeElement.querySelector('[name="lastName"]');

    const email: HTMLInputElement = fixture.nativeElement.querySelector('[name="email"]');

    expect(firstName.value).toBe('Lucas');
    expect(lastName.value).toBe('Fernández Vidal');
    expect(email.value).toBe('lucas.fernandez@example.com');
  });

  it('should disable saving while required fields are empty', async () => {
    const requiredInputs = Array.from(
      fixture.nativeElement.querySelectorAll('.profile-page__form input[required]'),
    ) as HTMLInputElement[];

    for (const input of requiredInputs) {
      input.value = '';
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }

    await fixture.whenStable();
    fixture.detectChanges();

    const saveButton: HTMLButtonElement =
      fixture.nativeElement.querySelector('.profile-page__save');

    expect(saveButton.disabled).toBe(true);
  });

  it('should save valid profile information', async () => {
    const values: Record<string, string> = {
      firstName: 'Alex',
      lastName: 'Morgan',
      email: 'alex@example.com',
      phone: '600123456',
      addressFullName: 'Alex Morgan',
      street: 'Main Street 12',
      city: 'Barcelona',
      postalCode: '08001',
      province: 'Barcelona',
      addressPhone: '600123456',
    };

    for (const [name, value] of Object.entries(values)) {
      const input: HTMLInputElement = fixture.nativeElement.querySelector(`[name="${name}"]`);

      input.value = value;
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }

    await fixture.whenStable();
    fixture.detectChanges();

    const form: HTMLFormElement = fixture.nativeElement.querySelector('.profile-page__form');

    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));

    await fixture.whenStable();
    fixture.detectChanges();

    const storedProfile = JSON.parse(localStorage.getItem('doomy-profile') ?? '{}');

    expect(storedProfile.firstName).toBe('Alex');
    expect(storedProfile.lastName).toBe('Morgan');
    expect(storedProfile.address.city).toBe('Barcelona');
    expect(fixture.nativeElement.textContent).toContain('Tus datos se han guardado correctamente.');
  });

  it('should display the order history link', () => {
    const link: HTMLAnchorElement = fixture.nativeElement.querySelector(
      '.profile-page__orders-link',
    );

    expect(link.getAttribute('href')).toBe('/orders');
  });

  it('should clear the save confirmation when a field changes', async () => {
    const form: HTMLFormElement = fixture.nativeElement.querySelector('.profile-page__form');

    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));

    await fixture.whenStable();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Tus datos se han guardado correctamente.');

    const firstNameInput: HTMLInputElement =
      fixture.nativeElement.querySelector('[name="firstName"]');

    firstNameInput.value = 'Alexandra';
    firstNameInput.dispatchEvent(new Event('input', { bubbles: true }));

    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).not.toContain(
      'Tus datos se han guardado correctamente.',
    );
  });
});
