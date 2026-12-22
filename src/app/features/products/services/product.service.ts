import { httpResource } from '@angular/common/http';
import { Injectable } from '@angular/core';
import type { Signal } from '@angular/core';

import { ProductDetail, ProductsResponse } from '../models/product';

/** Base URL of the DummyJSON products API. */
const API = 'https://dummyjson.com/products';

/** Maximum number of products returned by each catalogue request. */
export const PRODUCTS_PAGE_SIZE = 12;

/** Default response used before the products API returns data. */
const EMPTY_PRODUCTS_RESPONSE: ProductsResponse = {
  products: [],
  total: 0,
  skip: 0,
  limit: PRODUCTS_PAGE_SIZE,
};

/** Available catalogue sorting options. */
export type ProductSortOption =
  | 'default'
  | 'price-asc'
  | 'price-desc'
  | 'title-asc'
  | 'title-desc'
  | 'rating-asc'
  | 'rating-desc'
  | 'stock-asc'
  | 'stock-desc';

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
   * Loads products according to the active filters, sorting and pagination.
   * Search takes precedence over category filtering.
   */
  productsResource(
    searchTerm: Signal<string>,
    selectedCategory: Signal<string>,
    skip: Signal<number>,
    sortOption?: Signal<ProductSortOption>,
  ) {
    return httpResource<ProductsResponse>(
      () => {
        const query = searchTerm().trim();
        const category = selectedCategory();
        const sorting = sortOption?.() ?? 'default';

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

        if (sorting !== 'default') {
          const [sortBy, order] = sorting.split('-');

          params['sortBy'] = sortBy;
          params['order'] = order;
        }

        return { url, params };
      },
      {
        defaultValue: EMPTY_PRODUCTS_RESPONSE,
      },
    );
  }

  /**
   * Loads every product belonging to one category.
   * Used by product comparison and related product recommendations.
   */
  categoryProductsResource(category: Signal<string>) {
    return httpResource<ProductsResponse>(
      () => {
        const selectedCategory = category();

        if (!selectedCategory) {
          return undefined;
        }

        return {
          url: `${API}/category/${encodeURIComponent(selectedCategory)}`,
          params: {
            limit: 0,
          },
        };
      },
      {
        defaultValue: EMPTY_PRODUCTS_RESPONSE,
      },
    );
  }

  /**
   * Loads a product by its route identifier.
   * Returns undefined when no ID is available, avoiding an invalid request.
   */
  productResource(productId: Signal<string | null>) {
    return httpResource<ProductDetail>(() => {
      const id = productId();

      return id ? `${API}/${id}` : undefined;
    });
  }
}
