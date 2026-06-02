import { useState } from "react";

import ProductCard from "../components/ProductCard";
import products from "../data/products";

function Home() {
  const [search, setSearch] = useState("");

  const filteredProducts = products.filter(
    (product) =>
      product.name
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <>


      <div className="container">

        <h1>🔥 Trending Products</h1>

        <input
          className="search-box"
          type="text"
          placeholder="🔍 Search Products"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <div className="products">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>

      </div> 
      
       

    </>
  );
}

export default Home;