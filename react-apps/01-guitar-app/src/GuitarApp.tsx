import { useState } from "react";
import { Guitar } from "./guitar/components/Guitar";
import { Footer } from "./shared/components/Footer";
import { Header } from "./shared/components/Header";
import type { GuitarResponse } from "./guitar/types";
import { db } from "./data/data";

export const GuitarApp = () => {
  const [data] = useState<GuitarResponse[]>(db);
  const [cart, setCart] = useState<GuitarResponse[]>([]);

  const addToCart = (item: GuitarResponse) => {
    setCart((prevState) => [item, ...prevState])
  }

  console.log(cart);

  return (
    <>
      <Header />
      <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>

        <div className="row mt-5">
          {data.map((guitar) => (
            <Guitar key={guitar.id} guitar={guitar} addToCart={addToCart} />
          ))}
        </div>
      </main>

      <Footer />
    </>
  );
};
