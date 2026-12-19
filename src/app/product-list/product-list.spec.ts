
import { provideHttpClient } from "@angular/common/http";
import {
  HttpTestingController,
  provideHttpClientTesting,
} from "@angular/common/http/testing";
import { TestBed } from "@angular/core/testing";
import { provideRouter } from "@angular/router";

import { ProductList } from "./product-list";

describe("ProductList", () => {
  let httpTesting: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductList],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
      ],
    }).compileComponents();

    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
  });

  /**
   * Creates the component and resolves its initial API requests.
   */
  async function createComponent() {
    const fixture = TestBed.createComponent(ProductList);

    fixture.detectChanges();

    const categoriesRequest = httpTesting.expectOne(
      "https://dummyjson.com/products/category-list",
    );

    categoriesRequest.flush(["beauty", "fragrances"]);

    const productsRequest = httpTesting.expectOne(
      (request) =>
        request.url === "https://dummyjson.com/products" &&
        request.params.get("limit") === "10" &&
        request.params.get("skip") === "0",
    );

    productsRequest.flush({
      products: [
        {
          id: 1,
          title: "Test Product",
          description: "Test description",
          category: "beauty",
          price: 19.99,
          stock: 10,
          thumbnail: "https://example.com/product.jpg",
        },
      ],
      total: 1,
      skip: 0,
      limit: 10,
    });

    await fixture.whenStable();
    fixture.detectChanges();

    return fixture;
  }

  it("should create the component", () => {
    const fixture = TestBed.createComponent(ProductList);

    expect(fixture.componentInstance).toBeTruthy();
  });

  it("should display the products returned by the API", async () => {
    const fixture = await createComponent();

    expect(fixture.nativeElement.textContent).toContain("Test Product");
    expect(fixture.nativeElement.textContent).toContain("19.99");
  });

  it("should display the available categories", async () => {
    const fixture = await createComponent();

    const options = Array.from(
      fixture.nativeElement.querySelectorAll("select option"),
    ).map((option: any) => option.textContent.trim());

    expect(options).toContain("beauty");
    expect(options).toContain("fragrances");
  });

  it("should display the first pagination page", async () => {
    const fixture = await createComponent();

    expect(fixture.nativeElement.textContent).toContain("Página 1 de 1");
  });

  it("should disable the previous page button on the first page", async () => {
    const fixture = await createComponent();

    const buttons = Array.from(
      fixture.nativeElement.querySelectorAll("button"),
    ) as HTMLButtonElement[];

    const previousButton = buttons.find((button) =>
      button.textContent.includes("Anterior"),
    );

    expect(previousButton).toBeDefined();
    expect(previousButton?.disabled).toBe(true);
  });

  it("should display an empty state when the API returns no products", async () => {
    const fixture = TestBed.createComponent(ProductList);

    fixture.detectChanges();

    httpTesting
      .expectOne("https://dummyjson.com/products/category-list")
      .flush([]);

    httpTesting
      .expectOne(
        (request) => request.url === "https://dummyjson.com/products",
      )
      .flush({
        products: [],
        total: 0,
        skip: 0,
        limit: 10,
      });

    await fixture.whenStable();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain(
      "No hay productos en esta página.",
    );
  });
});
