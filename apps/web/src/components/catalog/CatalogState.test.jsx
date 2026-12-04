import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import CatalogState from "./CatalogState";

describe("CatalogState (cargando)", () => {
  it("dice que está cargando desde el primer momento", () => {
    render(<CatalogState type="loading" />);
    expect(screen.getByRole("status", { name: "Cargando servicios" })).toBeInTheDocument();
    expect(screen.getByText("Cargando servicios…")).toBeInTheDocument();
  });

  it("muestra 6 tarjetas esqueleto con el bloque visual", () => {
    const { container } = render(<CatalogState type="loading" />);
    expect(container.querySelectorAll(".skeleton-card")).toHaveLength(6);
    expect(container.querySelectorAll(".skeleton-visual")).toHaveLength(6);
  });
});
