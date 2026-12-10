import { fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App";

test("presenta Travel Calculator en tablet y conserva sus vistas responsive", () => {
  render(<App />);

  const cardVideo = screen.getByLabelText(/video de travel calculator/i, { selector: "video" });
  expect(cardVideo.closest(".tablet-card-device")).toBeInTheDocument();
  expect(cardVideo).toHaveAttribute("controls");

  fireEvent.click(
    screen.getByRole("button", {
      name: /ver imagen siguiente de travel calculator/i,
    }),
  );
  expect(screen.getByAltText(/resultado de costo y consumo de travel calculator en ipad/i)).toBeInTheDocument();

  fireEvent.click(
    screen.getByRole("button", {
      name: /ver caso completo de travel calculator/i,
    }),
  );
  const dialog = screen.getByRole("dialog");
  expect(within(dialog).getByAltText(/mapa y calculadora en escritorio/i)).toBeInTheDocument();
  expect(dialog.querySelector("video")).not.toBeInTheDocument();
  expect(dialog.textContent).not.toMatch(/React|Flask|Playwright|PostgreSQL/);

  const segundaMiniatura = screen
    .getAllByRole("button", {
      name: /ver imagen 2 de travel calculator/i,
    })
    .find((button) => button.querySelector("img"));
  fireEvent.click(segundaMiniatura);
  expect(segundaMiniatura).toHaveAttribute("aria-current", "true");

  fireEvent.click(
    within(dialog).getByRole("button", {
      name: /ver imagen 2 de travel calculator/i,
    }),
  );
  expect(
    screen.getByAltText(/formulario con los datos del viaje en iphone/i),
  ).toBeInTheDocument();
});
