import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AlertMessage } from './alert-message';

describe('AlertMessage', () => {
  let fixture: ComponentFixture<AlertMessage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlertMessage],
    }).compileComponents();

    fixture = TestBed.createComponent(AlertMessage);
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display projected content', () => {
    const messageElement = document.createElement('span');
    messageElement.textContent = 'Mensaje de prueba';

    fixture.nativeElement.querySelector('.alert__message').appendChild(messageElement);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Mensaje de prueba');
  });

  it('should display the title when provided', () => {
    fixture.componentRef.setInput('title', 'Aviso importante');
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Aviso importante');
  });

  it('should use the status role for informational alerts', () => {
    const alert = fixture.nativeElement.querySelector('.alert');

    expect(alert.getAttribute('role')).toBe('status');
    expect(alert.getAttribute('aria-live')).toBe('polite');
  });

  it('should use the alert role for error alerts', () => {
    fixture.componentRef.setInput('type', 'error');
    fixture.detectChanges();

    const alert = fixture.nativeElement.querySelector('.alert');

    expect(alert.getAttribute('role')).toBe('alert');
    expect(alert.getAttribute('aria-live')).toBe('assertive');
  });

  it('should apply the corresponding type class', () => {
    fixture.componentRef.setInput('type', 'warning');
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.alert').classList.contains('alert--warning')).toBe(
      true,
    );
  });

  it('should not display the close button by default', () => {
    expect(fixture.nativeElement.querySelector('.alert__close')).toBeNull();
  });

  it('should display the close button when dismissible is enabled', () => {
    fixture.componentRef.setInput('dismissible', true);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.alert__close')).not.toBeNull();
  });

  it('should hide the alert and emit dismissed when closed', () => {
    fixture.componentRef.setInput('dismissible', true);
    fixture.detectChanges();

    const dismissedSpy = vi.spyOn(fixture.componentInstance.dismissed, 'emit');

    fixture.nativeElement.querySelector('.alert__close').click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.alert')).toBeNull();
    expect(dismissedSpy).toHaveBeenCalledOnce();
  });

  it('should not render the alert after it has been closed', () => {
    fixture.componentInstance.close();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.alert')).toBeNull();
  });

  it('should display the information icon for informational alerts', () => {
    expect(fixture.nativeElement.querySelector('.alert__icon')?.textContent.trim()).toBe('i');
  });

  it('should not display the information icon for non-informational alerts', () => {
    fixture.componentRef.setInput('type', 'success');
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.alert__icon')).toBeNull();
  });
});
