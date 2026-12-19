import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Pagination } from './pagination';

describe('Pagination', () => {
  let fixture: ComponentFixture<Pagination>;
  let component: Pagination;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Pagination],
    }).compileComponents();

    fixture = TestBed.createComponent(Pagination);
    component = fixture.componentInstance;

    // Configure initial values through Angular's input binding mechanism.
    fixture.componentRef.setInput('currentPage', 2);
    fixture.componentRef.setInput('totalPages', 5);
    fixture.componentRef.setInput('itemCount', 10);
    fixture.componentRef.setInput('totalItems', 50);
    fixture.componentRef.setInput('canGoPrevious', true);
    fixture.componentRef.setInput('canGoNext', true);

    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should display the current page and total pages', () => {
    expect(fixture.nativeElement.textContent).toContain('Página 2 de 5');
  });

  it('should display the current item count and total items', () => {
    expect(fixture.nativeElement.textContent).toContain('(10 de 50)');
  });

  it('should enable both navigation buttons when navigation is available', () => {
    const buttons = fixture.nativeElement.querySelectorAll('button');

    expect(buttons[0].disabled).toBe(false);
    expect(buttons[1].disabled).toBe(false);
  });

  it('should disable the previous button when navigation is unavailable', () => {
    // Update the input using Angular so OnPush detects the change.
    fixture.componentRef.setInput('canGoPrevious', false);
    fixture.detectChanges();

    const previousButton: HTMLButtonElement = fixture.nativeElement.querySelectorAll('button')[0];

    expect(previousButton.disabled).toBe(true);
  });

  it('should disable the next button when navigation is unavailable', () => {
    // Update the input using Angular so OnPush detects the change.
    fixture.componentRef.setInput('canGoNext', false);
    fixture.detectChanges();

    const nextButton: HTMLButtonElement = fixture.nativeElement.querySelectorAll('button')[1];

    expect(nextButton.disabled).toBe(true);
  });

  it('should disable both buttons while loading', () => {
    // Loading state must disable both navigation controls.
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();

    const buttons = fixture.nativeElement.querySelectorAll('button');

    expect(buttons[0].disabled).toBe(true);
    expect(buttons[1].disabled).toBe(true);
  });

  it('should emit previousPage when clicking the previous button', () => {
    const emitSpy = vi.spyOn(component.previousPage, 'emit');

    const previousButton: HTMLButtonElement = fixture.nativeElement.querySelectorAll('button')[0];

    previousButton.click();

    expect(emitSpy).toHaveBeenCalledOnce();
  });

  it('should emit nextPage when clicking the next button', () => {
    const emitSpy = vi.spyOn(component.nextPage, 'emit');

    const nextButton: HTMLButtonElement = fixture.nativeElement.querySelectorAll('button')[1];

    nextButton.click();

    expect(emitSpy).toHaveBeenCalledOnce();
  });
});
