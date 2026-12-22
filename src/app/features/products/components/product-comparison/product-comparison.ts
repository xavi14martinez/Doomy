import { CurrencyPipe, DecimalPipe, DOCUMENT } from '@angular/common';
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

import type { Product, ProductDetail } from '../../models/product';
import { ProductService } from '../../services/product.service';

/**
 * Displays a side-by-side comparison between the selected product
 * and another product from exactly the same category.
 */
@Component({
  selector: 'app-product-comparison',
  imports: [CurrencyPipe, DecimalPipe],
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

  /**
   * Preserve the existing document overflow value so it can be restored
   * when the comparison component is destroyed.
   */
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
   * When the user has not selected one yet, the first available product is used.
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
   * @param event Native select change event.
   */
  protected selectProduct(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;

    this.selectedProductId.set(value ? Number(value) : null);
  }

  /**
   * Formats product dimensions for the comparison table.
   * @param product Product whose dimensions must be displayed.
   */
  protected dimensionsLabel(product: Product): string {
    const dimensions = product.dimensions;

    if (!dimensions) {
      return 'No disponible';
    }

    return `${dimensions.width} × ${dimensions.height} × ${dimensions.depth} cm`;
  }

  /** Closes the comparison when the Escape key is pressed. */
  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    this.comparisonClosed.emit();
  }

  /** Closes the comparison window. */
  protected closeComparison(): void {
    this.comparisonClosed.emit();
  }
}
