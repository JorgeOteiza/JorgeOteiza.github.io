import { fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App";

test("presenta AuthFlow como caso de seguridad full stack y muestra su galería responsive", () => {
  render(<App />);

  const hero = screen.getByLabelText(/video de authflow en iphone/i, { selector: "video" });
  expect(hero).toHaveAttribute("poster", "/projects/authflow/authflow-portada-iphone.webp");
  expect(hero.closest(".phone-device")).toBeInTheDocument();

  fireEvent.click(
    screen.getByRole("button", {
      name: /ver imagen siguiente de authflow/i,
    }),
  );
  expect(
    screen.getByAltText(/recuperación de acceso en iphone/i),
  ).toBeInTheDocument();

  fireEvent.click(
    screen.getByRole("button", {
      name: /ver caso completo de authflow/i,
    }),
  );

  expect(
    screen.getByRole("heading", { name: "AuthFlow", level: 2 }),
  ).toBeInTheDocument();
  const dialog = within(screen.getByRole("dialog"));
  expect(dialog.getByAltText(/registro de authflow en escritorio/i)).toBeInTheDocument();
  expect(dialog.queryByLabelText(/video de authflow/i)).not.toBeInTheDocument();
  expect(screen.getByText("Calidad y validación")).toBeInTheDocument();
  expect(screen.getByText("Origen del proyecto")).toBeInTheDocument();
  const repoLinks = screen.getAllByRole("link", { name: /ver repositorio/i });
  expect(repoLinks.length).toBeGreaterThanOrEqual(2);
  repoLinks.forEach((link) => {
    expect(link).toHaveAttribute(
      "href",
      "https://github.com/JorgeOteiza/authflow-react-flask",
    );
  });
});
