import { products } from "@/mocks/products.mock";
import { CustomJumbotron } from "../components/CustomJumbotron";
import { ProductsGrid } from "../components/ProductsGrid";
import { CustomPagination } from "@/shared/components/CustomPagination";
import { useParams } from "react-router";

export const GenderPage = () => {
  const { gender } = useParams();
  const genderLabel: string =
    gender === "men" ? "Hombres" : gender === "women" ? "Mujeres" : "Ninos";
  return (
    <>
      <CustomJumbotron
        title={`Productos para ${genderLabel}`}
        subtitle="Descubre nuestra colección de ropa minimalista y elegante inspirada en el diseño futurista de Tesla."
      />

      <ProductsGrid products={products} />

      <CustomPagination totalPages={5} />
    </>
  );
};
