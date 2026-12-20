import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccountButton } from './account-button';

describe('AccountButton', () => {
  let fixture: ComponentFixture<AccountButton>;
  let component: AccountButton;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccountButton],
    }).compileComponents();

    fixture = TestBed.createComponent(AccountButton);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should display the simulated account information', () => {
    expect(fixture.nativeElement.textContent).toContain('Hola, Alex');
    expect(fixture.nativeElement.textContent).toContain('Mi cuenta');
  });

  it('should expose the collapsed state by default', () => {
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('.store-header__account');

    expect(button.getAttribute('aria-expanded')).toBe('false');
  });

  it('should expose the expanded state when the sidebar is open', () => {
    fixture.componentRef.setInput('expanded', true);
    fixture.detectChanges();

    const button: HTMLButtonElement = fixture.nativeElement.querySelector('.store-header__account');

    expect(button.getAttribute('aria-expanded')).toBe('true');
  });

  it('should emit clicked when the account button is pressed', () => {
    const clickedSpy = vi.spyOn(component.clicked, 'emit');

    fixture.nativeElement.querySelector('.store-header__account').click();

    expect(clickedSpy).toHaveBeenCalledOnce();
  });
});
