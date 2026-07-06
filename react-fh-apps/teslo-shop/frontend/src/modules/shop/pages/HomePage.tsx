import { CustomPagination } from "@/shared/components/CustomPagination";
import { CustomJumbotron } from "../components/CustomJumbotron";
import { ProductsGrid } from "../components/ProductsGrid";
import { products } from "@/mocks/products.mock";

export const HomePage = () => {
  return (
    <>
      <CustomJumbotron title="Todos los productos" subtitle="Descubre nuestra colección de ropa minimalista y elegante inspirada en el diseño futurista de Tesla." />

      <ProductsGrid products={products} />

      <CustomPagination totalPages={5} />
    </>
  );
};
