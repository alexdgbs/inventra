import { describe, expect, it, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { PreferencesProvider, usePreferences } from "./PreferencesContext";

function Probe() {
  const { currency, setCurrency } = usePreferences();
  return <div>
    <span data-testid="currency">{currency}</span>
    <button onClick={() => setCurrency("USD")}>a USD</button>
    <button onClick={() => setCurrency("MXN")}>a MXN</button>
  </div>;
}

describe("PreferencesContext (moneda)", () => {
  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem("inventra-theme", "light");
  });

  it("arranca en MXN sin preferencia guardada", () => {
    render(<PreferencesProvider><Probe /></PreferencesProvider>);
    expect(screen.getByTestId("currency")).toHaveTextContent("MXN");
  });

  it("un valor guardado inválido vuelve a MXN", () => {
    localStorage.setItem("inventra-currency", "EUR");
    render(<PreferencesProvider><Probe /></PreferencesProvider>);
    expect(screen.getByTestId("currency")).toHaveTextContent("MXN");
  });

  it("respeta USD guardado", () => {
    localStorage.setItem("inventra-currency", "USD");
    render(<PreferencesProvider><Probe /></PreferencesProvider>);
    expect(screen.getByTestId("currency")).toHaveTextContent("USD");
  });

  it("cambiar a USD persiste tras recargar", () => {
    const { unmount } = render(<PreferencesProvider><Probe /></PreferencesProvider>);
    fireEvent.click(screen.getByRole("button", { name: "a USD" }));
    expect(localStorage.getItem("inventra-currency")).toBe("USD");
    unmount();
    render(<PreferencesProvider><Probe /></PreferencesProvider>);
    expect(screen.getByTestId("currency")).toHaveTextContent("USD");
  });
});
