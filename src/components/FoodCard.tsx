import type { Food } from "../types/food";

type FoodCardProps = {
  food: Food;
  addToCart: (foodId: number) => void;
};

const FoodCard = ({
  food: { id, name, price, rating, description, category, isAvailable },
  addToCart,
}: FoodCardProps) => {
  return (
    <>
      <h1>{name}</h1>
      <h4>{description}</h4>
      <p>{isAvailable ? "Available" : "Out of Stock"}</p>
      <button>{category}</button>
      <p>
        {price} {rating}{" "}
      </p>
      <button disabled={!isAvailable} onClick={() => addToCart(id)}>
        Add to Cart
      </button>
    </>
  );
};

export default FoodCard;
