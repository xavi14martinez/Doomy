import { httpResource } from '@angular/common/http';
import { Injectable, Signal } from '@angular/core';

import { ProductDetail, ProductsResponse } from '../models/product';

/** Base URL of the DummyJSON products API. */
const API = 'https://dummyjson.com/products';

/** Number of products returned by each catalogue request. */
export const PRODUCTS_PAGE_SIZE = 10;

/** Default response used before the products API returns data. */
const EMPTY_PRODUCTS_RESPONSE: ProductsResponse = {
  products: [],
  total: 0,
  skip: 0,
  limit: PRODUCTS_PAGE_SIZE,
};

/**
 * Handles product API resources and centralizes endpoint configuration.
 * Components consume these resources without knowing the API URL structure.
 */
@Injectable({
  providedIn: 'root',
})
export class ProductService {
  /** Loads all available product categories. */
  categoriesResource() {
    return httpResource<string[]>(() => `${API}/category-list`, {
      defaultValue: [],
    });
  }

  /**
   * Loads products according to the active search, category and pagination.
   * Search takes precedence over category filtering.
   *
   * @param searchTerm Search query already processed by the debounce.
   * @param selectedCategory Currently selected category.
   * @param skip Number of products to skip.
   */
  productsResource(
    searchTerm: Signal<string>,
    selectedCategory: Signal<string>,
    skip: Signal<number>,
  ) {
    return httpResource<ProductsResponse>(
      () => {
        const query = searchTerm().trim();
        const category = selectedCategory();

        let url = API;

        const params: Record<string, string | number> = {
          limit: PRODUCTS_PAGE_SIZE,
          skip: skip(),
        };

        if (query) {
          url = `${API}/search`;
          params['q'] = query;
        } else if (category) {
          url = `${API}/category/${encodeURIComponent(category)}`;
        }

        return { url, params };
      },
      {
        defaultValue: EMPTY_PRODUCTS_RESPONSE,
      },
    );
  }

  /**
   * Loads a product by its route identifier.
   * Returns undefined when no ID is available, avoiding an invalid request.
   *
   * @param productId Signal containing the current product ID.
   */
  productResource(productId: Signal<string | null>) {
    return httpResource<ProductDetail>(() => {
      const id = productId();

      return id ? `${API}/${id}` : undefined;
    });
  }
}
