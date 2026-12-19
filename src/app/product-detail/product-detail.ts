
import { CurrencyPipe, DecimalPipe } from "@angular/common";
import { httpResource } from "@angular/common/http";
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { map } from "rxjs/operators";

import { Loader } from "../loader/loader";
import { ProductDetail as ProductDetailModel } from "../models/product";

/** Base URL of the DummyJSON products API. */
const API = "https://dummyjson.com/products";

/**
 * Displays the information of a product selected from the catalogue.
 * Retrieves the product ID from the route and loads its details from the API.
 */
@Component({
  selector: "app-product-detail",
  imports: [RouterLink, CurrencyPipe, DecimalPipe, Loader],
  templateUrl: "./product-detail.html",
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: "./product-detail.css",
})
export class ProductDetail {
  /** Provides access to the parameters of the current route. */
  private readonly route = inject(ActivatedRoute);

  /**
   * Converts the route product ID into a signal.
   * Updates automatically when the route parameter changes.
   */
  private readonly productId = toSignal(
    this.route.paramMap.pipe(map((params) => params.get("id"))),
    { initialValue: null },
  );

  /** Stores the URL of the image currently selected in the gallery. */
  protected readonly selectedImageUrl = signal<string | null>(null);

  /**
   * Loads the product details whenever the route product ID changes.
   * Returns undefined when no product ID is available, preventing an invalid request.
   */
  protected readonly productResource = httpResource<ProductDetailModel>(() => {
    const id = this.productId();

    return id ? `${API}/${id}` : undefined;
  });

  /** Product data exposed to the template, or null when no data is available. */
  protected readonly product = computed(() =>
    this.productResource.hasValue() ? this.productResource.value() : null,
  );

  /**
   * Returns the selected gallery image.
   * Falls back to the product thumbnail when no valid selection exists.
   */
  protected readonly selectedImage = computed(() => {
    const product = this.product();
    const selectedUrl = this.selectedImageUrl();

    if (!product) {
      return null;
    }

    return selectedUrl && product.images.includes(selectedUrl)
      ? selectedUrl
      : product.thumbnail;
  });

  /** Updates the image displayed in the product gallery. */
  protected selectImage(imageUrl: string): void {
    this.selectedImageUrl.set(imageUrl);
  }

  /** Indicates whether the product request is currently in progress. */
  protected readonly loading = computed(() =>
    this.productResource.isLoading(),
  );

  /**
   * Returns a user-friendly error message when the product cannot be displayed.
   * Distinguishes between a missing route ID and an API request failure.
   */
  protected readonly error = computed(() => {
    if (!this.productId()) {
      return "Producto no encontrado.";
    }

    if (this.productResource.status() === "error") {
      return "No se pudo cargar el producto.";
    }

    return null;
  });
}
