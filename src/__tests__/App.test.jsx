import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import App from "../App";
import useFetchStore from "../hooks/useFetchStoreInfo";
import useCoffeeOptions from "../hooks/useCoffeeOptions";

vi.mock("../hooks/useFetchStoreInfo", () => ({
  default: vi.fn()
}));

vi.mock("../hooks/useCoffeeOptions", () => ({
  default: vi.fn()
}));

describe("App Component", () => {
  it("renders without crashing and shows the Home page by default", () => {
    vi.mocked(useFetchStore).mockReturnValue({
      loading: false,
      data: [{ name: "Cawfee+", description: "Test Desc", phone_number: "123" }]
    });

    vi.mocked(useCoffeeOptions).mockReturnValue({
      coffeeOptions: [],
      loading: false,
      deleteCoffeeOption: vi.fn(),
      editCoffeeOption: vi.fn()
    });

    render(<App />);

    expect(screen.getByText("Cawfee+")).toBeInTheDocument();
  });
});