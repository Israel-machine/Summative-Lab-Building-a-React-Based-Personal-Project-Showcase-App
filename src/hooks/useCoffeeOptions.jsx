import { useContext } from "react";
import { CoffeeOptionsContext } from "./CoffeeContext";

const useCoffeeOptions = () => useContext(CoffeeOptionsContext)

export default useCoffeeOptions