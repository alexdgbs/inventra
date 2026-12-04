import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Footer from "./Footer";

describe("Footer", () => {
  it("muestra el copyright con el año actual", () => {
    render(<MemoryRouter><Footer /></MemoryRouter>);
    expect(screen.getByText(`© ${new Date().getFullYear()} Inventra`)).toBeInTheDocument();
  });

  it("conserva los enlaces de Servicios e Iniciar sesión", () => {
    render(<MemoryRouter><Footer /></MemoryRouter>);
    expect(screen.getByRole("link", { name: "Servicios" })).toHaveAttribute("href", "/#catalogo");
    expect(screen.getByRole("link", { name: "Iniciar sesión" })).toHaveAttribute("href", "/login");
  });
});
