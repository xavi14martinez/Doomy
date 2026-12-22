import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  HostListener,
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
export class ProductComparison {
  /** Product that remains fixed on the left side of the comparison. */
  readonly product = input.required<ProductDetail>();

  /** Notifies the parent when the comparison window must be closed. */
  readonly comparisonClosed = output<void>();

  private readonly productService = inject(ProductService);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);

  /** Original body overflow value, restored when the modal is destroyed. */
  private readonly previousBodyOverflow = this.document.body.style.overflow;

  constructor() {
    // Prevent the page behind the modal from scrolling.
    this.document.body.style.overflow = 'hidden';

    // Restore the original document style when the modal is closed.
    this.destroyRef.onDestroy(() => {
      this.document.body.style.overflow = this.previousBodyOverflow;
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

  /**
   * Updates the selected comparison product.
   * @param productId ID of the newly selected product.
   */
  protected selectProduct(productId: number): void {
    this.selectedProductId.set(productId);
  }

  /** Closes the comparison when the Escape key is pressed. */
  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    this.closeComparison();
  }

  /** Closes the comparison window. */
  protected closeComparison(): void {
    this.comparisonClosed.emit();
  }
}
