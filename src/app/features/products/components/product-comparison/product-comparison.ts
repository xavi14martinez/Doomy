import { DOCUMENT } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  HostListener,
  ViewChild,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';

import type { ProductDetail } from '../../models/product';
import { ProductService } from '../../services/product.service';
import { ProductComparisonProductCard } from '../product-comparison-product-card/product-comparison-product-card';
import { ProductComparisonTable } from '../product-comparison-table/product-comparison-table';

/**
 * Coordinates the product comparison modal.
 * Handles category loading, product selection and modal visibility.
 */
@Component({
  selector: 'app-product-comparison',
  imports: [ProductComparisonProductCard, ProductComparisonTable],
  templateUrl: './product-comparison.html',
  styleUrl: './product-comparison.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductComparison implements AfterViewInit {
  /** Product that remains fixed on the left side of the comparison. */
  readonly product = input.required<ProductDetail>();

  /** Notifies the parent when the comparison window must be closed. */
  readonly comparisonClosed = output<void>();

  @ViewChild('dialog', { static: true })
  private readonly dialog!: ElementRef<HTMLElement>;

  private readonly productService = inject(ProductService);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);

  /** Element that opened the dialog, used to restore focus when it closes. */
  private readonly triggerElement = this.document.activeElement as HTMLElement | null;

  /** Original body overflow value, restored when the modal is destroyed. */
  private readonly previousBodyOverflow = this.document.body.style.overflow;

  constructor() {
    this.document.body.style.overflow = 'hidden';

    this.destroyRef.onDestroy(() => {
      this.document.body.style.overflow = this.previousBodyOverflow;

      if (this.triggerElement?.isConnected) {
        this.triggerElement.focus();
      }
    });
  }

  /** Category used to retrieve alternative products. */
  private readonly category = computed(() => this.product().category);

  /** Loads products belonging exclusively to the current product category. */
  protected readonly productsResource = this.productService.categoryProductsResource(this.category);

  /** ID of the alternative product selected by the user. */
  protected readonly selectedProductId = signal<number | null>(null);

  /** Products available for comparison, excluding the original product. */
  protected readonly availableProducts = computed(() =>
    this.productsResource
      .value()
      .products.filter((candidate) => candidate.id !== this.product().id),
  );

  /**
   * Resolves the selected alternative product.
   * Uses the first available product when no explicit selection exists.
   */
  protected readonly selectedProduct = computed(() => {
    const products = this.availableProducts();
    const selectedId = this.selectedProductId();

    if (selectedId !== null) {
      const selected = products.find((candidate) => candidate.id === selectedId);

      if (selected) {
        return selected;
      }
    }

    return products[0] ?? null;
  });

  /** Indicates whether the category request is still running. */
  protected readonly loading = computed(() => this.productsResource.isLoading());

  /** Indicates whether the category request failed. */
  protected readonly hasError = computed(() => this.productsResource.status() === 'error');

  /** Moves the initial keyboard focus into the dialog. */
  ngAfterViewInit(): void {
    const firstFocusable = this.getFocusableElements()[0];

    (firstFocusable ?? this.dialog.nativeElement).focus();
  }

  /**
   * Updates the selected comparison product.
   * @param productId ID of the newly selected product.
   */
  protected selectProduct(productId: number): void {
    this.selectedProductId.set(productId);
  }

  /**
   * Handles Escape and keeps keyboard focus inside the modal.
   * @param event Native keyboard event.
   */
  @HostListener('document:keydown', ['$event'])
  protected onDocumentKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      this.closeComparison();
      return;
    }

    if (event.key !== 'Tab') {
      return;
    }

    const focusableElements = this.getFocusableElements();

    if (focusableElements.length === 0) {
      event.preventDefault();
      this.dialog.nativeElement.focus();
      return;
    }

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    const activeElement = this.document.activeElement;

    if (
      event.shiftKey &&
      (activeElement === firstElement || !this.dialog.nativeElement.contains(activeElement))
    ) {
      event.preventDefault();
      lastElement.focus();
      return;
    }

    if (
      !event.shiftKey &&
      (activeElement === lastElement || !this.dialog.nativeElement.contains(activeElement))
    ) {
      event.preventDefault();
      firstElement.focus();
    }
  }

  /** Returns the enabled and visible keyboard-focusable elements in the dialog. */
  private getFocusableElements(): HTMLElement[] {
    const selector = [
      'a[href]',
      'area[href]',
      'button:not([disabled])',
      'input:not([disabled])',
      'select:not([disabled])',
      'textarea:not([disabled])',
      '[tabindex]:not([tabindex="-1"])',
    ].join(',');

    return Array.from(this.dialog.nativeElement.querySelectorAll<HTMLElement>(selector)).filter(
      (element) => !element.hidden && element.getAttribute('aria-hidden') !== 'true',
    );
  }

  /** Closes the comparison window. */
  protected closeComparison(): void {
    this.comparisonClosed.emit();
  }
}
