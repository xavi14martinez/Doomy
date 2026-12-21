import { TestBed } from '@angular/core/testing';

import { ProductViewToggle, ProductViewMode } from './product-view-toggle';

describe('ProductViewToggle', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductViewToggle],
    }).compileComponents();
  });

  function createComponent(viewMode: ProductViewMode = 'list') {
    const fixture = TestBed.createComponent(ProductViewToggle);

    fixture.componentRef.setInput('viewMode', viewMode);
    fixture.detectChanges();

    return fixture;
  }

  it('should create the component', () => {
    const fixture = createComponent();

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render both view options', () => {
    const fixture = createComponent();

    const buttons = fixture.nativeElement.querySelectorAll('button');

    expect(buttons.length).toBe(2);
    expect(buttons[0].getAttribute('aria-label')).toBe('Vista de lista');
    expect(buttons[1].getAttribute('aria-label')).toBe('Vista de cuadrícula');
  });

  it('should mark the list view as selected', () => {
    const fixture = createComponent('list');

    const buttons = fixture.nativeElement.querySelectorAll('button');

    expect(buttons[0].getAttribute('aria-pressed')).toBe('true');
    expect(buttons[1].getAttribute('aria-pressed')).toBe('false');
  });

  it('should mark the grid view as selected', () => {
    const fixture = createComponent('grid');

    const buttons = fixture.nativeElement.querySelectorAll('button');

    expect(buttons[0].getAttribute('aria-pressed')).toBe('false');
    expect(buttons[1].getAttribute('aria-pressed')).toBe('true');
  });

  it('should emit list when selecting the list view', () => {
    const fixture = createComponent('grid');
    const emitSpy = vi.spyOn(fixture.componentInstance.viewModeChange, 'emit');

    const listButton: HTMLButtonElement = fixture.nativeElement.querySelectorAll('button')[0];
    listButton.click();

    expect(emitSpy).toHaveBeenCalledOnce();
    expect(emitSpy).toHaveBeenCalledWith('list');
  });

  it('should emit grid when selecting the grid view', () => {
    const fixture = createComponent('list');
    const emitSpy = vi.spyOn(fixture.componentInstance.viewModeChange, 'emit');

    const gridButton: HTMLButtonElement = fixture.nativeElement.querySelectorAll('button')[1];
    gridButton.click();

    expect(emitSpy).toHaveBeenCalledOnce();
    expect(emitSpy).toHaveBeenCalledWith('grid');
  });
});
