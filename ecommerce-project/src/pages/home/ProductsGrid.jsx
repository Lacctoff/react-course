import Product from "./Product";

const ProductsGrid = ({ products, loadCart }) => {
  return (
    <div className="products-grid">
      {products.map((product, id) => {
        return (
          <Product
            key={id}
            product={product}
            id={id}
            loadCart={loadCart}
          />
        );
      })}
    </div>
  );
};

export default ProductsGrid;
