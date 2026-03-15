import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { MemoryRouter } from "react-router-dom";
import Home from "../pages/Home";
import useFetchStore from "../hooks/useFetchStoreInfo";

vi.mock("../hooks/useFetchStoreInfo");

describe("Home Integration Tests", () => {
  const mockStoreData = [
    {
      name: "Cawfee+",
      description: "Get the basics or discover something life changing!",
      phone_number: "1(800)-080-8008",
    },
  ];

  it("shows loading state", () => {
    useFetchStore.mockReturnValue({ loading: true, data: [] });

    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );

    expect(screen.getByText(/loading.../i)).toBeInTheDocument();
    expect(screen.queryByRole("heading", { level: 1 })).not.toBeInTheDocument();
  });

  it("renders the full page including NavBar and Store Info", () => {
    useFetchStore.mockReturnValue({ loading: false, data: mockStoreData });

    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );
    expect(screen.getByText("Cawfee+")).toBeInTheDocument();
    expect(screen.getByText("Get the basics or discover something life changing!")).toBeInTheDocument();
    expect(screen.getByText("Phone Number:1(800)-080-8008")).toBeInTheDocument();
  });
});