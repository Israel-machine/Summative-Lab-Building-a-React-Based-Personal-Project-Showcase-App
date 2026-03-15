import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { MemoryRouter } from "react-router-dom";
import Admin from "../pages/Admin";

describe("Admin Component", () => {
    beforeEach(() => {
        vi.stubGlobal("fetch", vi.fn());
        vi.spyOn(window, "alert").mockImplementation(() => { });
        vi.clearAllMocks();
    });

    it("renders the form correctly", () => {
        render(
            <MemoryRouter>
                <Admin />
            </MemoryRouter>
        );

        expect(screen.getByText("Admin Portal")).toBeInTheDocument();
        const inputs = screen.queryAllByPlaceholderText("Enter Details");
        expect(inputs.length).toBeGreaterThan(0); expect(screen.getByRole("button", { name: /submit/i })).toBeInTheDocument();
    });

    it("submits the form and shows a success alert", async () => {
        const user = userEvent.setup();

        fetch.mockResolvedValueOnce({
            ok: true,
            json: async () => ({ name: "Espresso" }),
        });

        render(
            <MemoryRouter>
                <Admin />
            </MemoryRouter>
        );

        const inputs = screen.getAllByPlaceholderText("Enter Details");

        await user.type(inputs[0], "Espresso");
        await user.type(inputs[1], "5");
        await user.click(screen.getByRole("button", { name: /submit/i }));

        await waitFor(() => {
            expect(fetch).toHaveBeenCalledWith(
                "http://localhost:3000/coffee",
                expect.objectContaining({
                    method: "POST",
                    body: expect.stringContaining('"name":"Espresso"'),
                })
            );
        });

        expect(window.alert).toHaveBeenCalledWith("Your Espresso was added succesfully!");
    });

    it("shows an error alert when fetch fails", async () => {
        const user = userEvent.setup();
        fetch.mockRejectedValueOnce(new Error("Network Error"));

        render(
            <MemoryRouter>
                <Admin />
            </MemoryRouter>
        );

        await user.click(screen.getByRole("button", { name: /submit/i }));

        await waitFor(() => {
            expect(window.alert).toHaveBeenCalledWith("Failed to add item. Please check your server.");
        });
    });
});