import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import Shop from "../pages/Shop";
import useCoffeeOptions from "../hooks/useCoffeeOptions";

vi.mock("../hooks/useCoffeeOptions");

describe("Shop Component", () => {
  const mockCoffee = [
    { id: 1, name: "Dark Roast", price: 15, origin: "Colombia", description: "Bold" },
    { id: 2, name: "Light Roast", price: 18, origin: "Ethiopia", description: "Fruity" }
  ];

  it("shows loading state initially", () => {
    vi.mocked(useCoffeeOptions).mockReturnValue({
      coffeeOptions: [],
      loading: true,
      deleteCoffeeOption: vi.fn(),
      editCoffeeOption: vi.fn()
    });

    render(<Shop />);
    expect(screen.getByText(/loading coffee.../i)).toBeInTheDocument();
  });

  it("renders all coffee cards when loading is finished", () => {
    vi.mocked(useCoffeeOptions).mockReturnValue({
      coffeeOptions: mockCoffee,
      loading: false,
      deleteCoffeeOption: vi.fn(),
      editCoffeeOption: vi.fn()
    });

    render(
      <MemoryRouter>
        <Shop />
      </MemoryRouter>
    );

    expect(screen.getByText("Dark Roast")).toBeInTheDocument();
    expect(screen.getByText("Light Roast")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
  });

  it("filters coffee cards based on search input", async () => {
    const user = userEvent.setup();
    vi.mocked(useCoffeeOptions).mockReturnValue({
      coffeeOptions: mockCoffee,
      loading: false,
      deleteCoffeeOption: vi.fn(),
      editCoffeeOption: vi.fn()
    });

    render(
      <MemoryRouter>
        <Shop />
      </MemoryRouter>
    );

    const searchInput = screen.getByRole("textbox");
    await user.type(searchInput, "Dark");

    expect(screen.getByText("Dark Roast")).toBeInTheDocument();
    expect(screen.queryByText("Light Roast")).not.toBeInTheDocument();
  });
});