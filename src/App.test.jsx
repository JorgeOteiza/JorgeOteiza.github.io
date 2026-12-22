import { fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App";

test("muestra la presentación y las secciones principales", () => {
  render(<App />);
  expect(
    screen.getByRole("heading", { name: /desarrollo aplicaciones web/i }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: /tecnologías que uso en mis proyectos/i }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: /proyectos destacados/i }),
  ).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Ver CV" })).toHaveAttribute(
    "href",
    expect.stringContaining("/CV_Jorge_Oteiza_Full_Stack_Developer.pdf"),
  );
  expect(
    screen.getByRole("link", {
      name: "Abrir currículum de Jorge Oteiza en una pestaña nueva",
    }),
  ).toHaveAttribute(
    "href",
    expect.stringContaining("/CV_Jorge_Oteiza_Full_Stack_Developer.pdf"),
  );
  expect(screen.getByText(/pytest/i)).toBeInTheDocument();
  expect(screen.getByText("FastAPI")).toBeInTheDocument();
  expect(screen.getByText("Docker")).toBeInTheDocument();
  expect(screen.getByText("GitHub Actions")).toBeInTheDocument();
  expect(screen.getByText("Playwright")).toBeInTheDocument();
  expect(screen.getByText("Cloudflare Pages")).toBeInTheDocument();
  expect(screen.getByText("MapLibre")).toBeInTheDocument();
  expect(screen.getByText("LocationIQ")).toBeInTheDocument();
  expect(screen.queryByText("Google Maps")).not.toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: /datos e infraestructura/i }),
  ).toBeInTheDocument();
  expect(screen.getByText("Prompt Engineering")).toBeInTheDocument();
  expect(screen.getByText("Claude Code")).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: "Herramientas complementarias" }),
  ).toBeInTheDocument();
  expect(
    screen.getByText(/asistentes de IA utilizados como apoyo al desarrollo/i),
  ).toBeInTheDocument();
  document
    .querySelectorAll("#tecnologias .skill-icon-card")
    .forEach((card) => {
      const image = card.querySelector("img");
      expect(image || card.querySelector(".skill-symbol")).toBeTruthy();
      if (image) {
        expect(image).toHaveAttribute("src");
      }
      expect(card.querySelector("span:last-child")).not.toBeEmptyDOMElement();
    });
  expect(screen.getByText("Cómo trabajo")).toBeInTheDocument();
  expect(screen.getAllByText(/full stack/i).length).toBeGreaterThanOrEqual(4);
  expect(screen.getByText(/Full Stack Developer Junior/i)).toBeInTheDocument();
  expect(
    screen.getByText(/mi primera oportunidad laboral en desarrollo Full Stack/i),
  ).toBeInTheDocument();
  expect(
    Array.from(document.querySelectorAll(".projects-grid .phone-project h3")).map(
      (heading) => heading.textContent,
    ),
  ).toEqual([
    "Minimarket Manager",
    "Travel Calculator",
    "El Rincón del Vino",
    "AuthFlow",
  ]);
  const shortUrlCard = screen.getByText("Short URL").closest(".other-project-card-shell");
  expect(
    within(shortUrlCard).getByRole("link", { name: /ver aplicación/i }),
  ).toHaveAttribute("href", "https://short.jacou.cl/");
});

test("distingue el origen independiente y colaborativo de los proyectos", () => {
  render(<App />);

  fireEvent.click(
    screen.getByRole("button", {
      name: /ver caso completo de el rincón del vino/i,
    }),
  );
  expect(
    screen.getByText(/equipo de cuatro personas/i),
  ).toBeInTheDocument();
  expect(
    screen
      .getAllByRole("link", { name: /ver repositorio/i })
      .every(
        (link) =>
          link.getAttribute("href") ===
          "https://github.com/JorgeOteiza/Sitio.Web_E-Comerce-wine",
      ),
  ).toBe(true);

  fireEvent.keyDown(window, { key: "Escape" });
  fireEvent.click(
    screen.getByRole("button", {
      name: /ver caso completo de minimarket manager/i,
    }),
  );
  expect(
    screen.getByText(/desarrollo full stack independiente para un minimarket familiar/i),
  ).toBeInTheDocument();

  fireEvent.keyDown(window, { key: "Escape" });
  expect(
    screen.getByText(/estima el gasto en combustible sin registrarte/i),
  ).toBeInTheDocument();
});

test("no expone repositorios privados y aclara el estado publicado de Travel Calculator", () => {
  render(<App />);

  fireEvent.click(
    screen.getByRole("button", {
      name: /ver caso completo de travel calculator/i,
    }),
  );
  expect(
    screen.getByText(/Travel Calculator está en producción/i),
  ).toBeInTheDocument();
  expect(
    screen.queryByRole("link", { name: /ver repositorio/i }),
  ).not.toBeInTheDocument();
  expect(
    screen.getAllByRole("link", { name: /ver aplicación/i }).some(
      (link) => link.getAttribute("href") === "https://travelcalculator.jacou.cl/",
    ),
  ).toBe(true);

  fireEvent.keyDown(window, { key: "Escape" });
  fireEvent.click(
    screen.getByRole("button", {
      name: /ver caso completo de minimarket manager/i,
    }),
  );
  expect(
    screen.queryByRole("link", { name: /ver repositorio/i }),
  ).not.toBeInTheDocument();
});

test("abre y cierra el detalle de un proyecto con Escape", () => {
  render(<App />);
  fireEvent.click(
    screen.getByRole("button", {
      name: /ver caso completo de minimarket manager/i,
    }),
  );
  expect(screen.getByRole("dialog")).toBeInTheDocument();

  fireEvent.keyDown(window, { key: "Escape" });
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});

test("muestra las capturas adicionales en el proyecto correcto", () => {
  render(<App />);

  fireEvent.click(
    screen.getByRole("button", {
      name: /archivo galáctico de star wars/i,
    }),
  );

  fireEvent.click(
    screen.getByRole("button", {
      name: /ver imagen 2 de archivo galáctico de star wars/i,
    }),
  );

  expect(
    screen.getByAltText(/catálogo de personajes de star wars/i),
  ).toBeInTheDocument();
});

test("separa la galería breve y el detalle completo de Minimarket Manager", () => {
  render(<App />);

  expect(screen.getByLabelText(/video de minimarket manager/i, { selector: "video" })).toHaveAttribute("controls");

  fireEvent.click(
    screen.getByRole("button", {
      name: /ver imagen siguiente de minimarket manager/i,
    }),
  );
  expect(screen.getByAltText(/estadísticas de ventas y comparación de períodos/i)).toBeInTheDocument();

  fireEvent.click(
    screen.getByRole("button", {
      name: /ver caso completo de minimarket manager/i,
    }),
  );
  expect(screen.getByRole("dialog").querySelector("video")).toBeNull();
  fireEvent.keyDown(window, { key: "ArrowRight" });
  expect(
    within(screen.getByRole("dialog")).getByAltText(/gestión de productos desde iphone/i),
  ).toBeInTheDocument();

  fireEvent.keyDown(window, { key: "ArrowLeft" });
  expect(
    screen.getByAltText(/punto de venta con productos y total/i),
  ).toBeInTheDocument();

  fireEvent.click(
    within(screen.getByRole("dialog")).getByRole("button", {
      name: /ver imagen 3 de minimarket manager/i,
    }),
  );

  expect(
    screen.getByAltText(/carrito con productos y total de la venta en ipad/i),
  ).toBeInTheDocument();
  expect(document.querySelector(".project-preview-tablet")).toBeInTheDocument();

  fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: /ver imagen 2 de minimarket manager/i }));
  expect(document.querySelector(".project-preview-phone")).toBeInTheDocument();
  expect(screen.getByAltText(/gestión de productos desde iphone/i)).toBeInTheDocument();
});

test("permite arrastrar con el mouse la galería del celular", () => {
  render(<App />);

  fireEvent.click(screen.getByRole("button", { name: /ver imagen siguiente de minimarket manager/i }));
  const firstImage = screen.getByAltText(/estadísticas de ventas y comparación de períodos/i);
  const carousel = firstImage.closest(".phone-media");

  const dispatchPointer = (type, clientX) => {
    const event = new Event(type, { bubbles: true });
    Object.defineProperties(event, {
      pointerId: { value: 1 },
      clientX: { value: clientX },
    });
    fireEvent(carousel, event);
  };

  dispatchPointer("pointerdown", 180);
  dispatchPointer("pointermove", 90);
  dispatchPointer("pointerup", 90);

  expect(screen.getByAltText(/productos más vendidos y ventas por categoría/i)).toBeInTheDocument();
});

test("muestra el video solo en la tarjeta de El Rincón del Vino por dispositivo", () => {
  render(<App />);
  const mobile = screen.getByLabelText(/video de el rincón del vino en iphone/i, { selector: "video" });
  expect(mobile).toHaveAttribute("src", "/projects/ecommerce/el-rincon-del-vino-flujo-iphone.mp4");
  expect(mobile).toHaveAttribute("poster", "/projects/ecommerce/iphone-portada-menu.webp");
  const card = within(mobile.closest(".phone-device"));
  const play = vi.spyOn(mobile, "play").mockResolvedValue();
  fireEvent.click(card.getByRole("button", { name: /reproducir demostración/i }));
  expect(play).toHaveBeenCalledOnce();
  fireEvent.play(mobile);
  Object.defineProperty(mobile, "duration", { value: 20, configurable: true });
  fireEvent.loadedMetadata(mobile);
  const progress = screen.getByRole("slider", { name: /posición del video/i });
  fireEvent.change(progress, { target: { value: "9" } });
  expect(mobile.currentTime).toBe(9);
  fireEvent.change(progress, { target: { value: "3" } });
  expect(mobile.currentTime).toBe(3);
  expect(screen.getByRole("button", { name: /pausar demostración/i })).toBeVisible();
  fireEvent.pause(mobile);
  expect(progress).not.toBeInTheDocument();
  fireEvent.play(mobile);
  fireEvent.ended(mobile);
  expect(mobile).not.toBeInTheDocument();
  expect(screen.getByLabelText(/video de el rincón del vino en iphone/i, { selector: "video" }))
    .toHaveAttribute("poster", "/projects/ecommerce/iphone-portada-menu.webp");
  expect(card.getByRole("button", { name: /reproducir demostración/i })).toBeVisible();
  play.mockRestore();
  fireEvent.click(screen.getByRole("button", { name: /ver imagen siguiente de el rincón del vino/i }));
  expect(screen.getByAltText(/catálogo de vinos en iphone/i)).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: /ver caso completo de el rincón del vino/i }));
  const dialog = within(screen.getByRole("dialog"));
  expect(dialog.queryByLabelText(/video de el rinc.n del vino/i)).not.toBeInTheDocument();
  fireEvent.click(dialog.getByRole("button", { name: /ver imagen 6 de el rincón del vino/i }));
  expect(dialog.getByAltText(/historial de compras en escritorio/i)).toBeInTheDocument();
});
