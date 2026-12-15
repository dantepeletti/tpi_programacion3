const THEME_KEY = "tema";

type Tema = "light" | "dark";

function aplicarTema(tema: Tema): void {
    document.documentElement.setAttribute("data-theme", tema);

    const botonTema =
        document.querySelector<HTMLButtonElement>("#btn-tema");

    if (botonTema) {
        botonTema.textContent =
            tema === "dark" ? "☀️ Modo claro" : "🌙 Modo oscuro";

        botonTema.setAttribute(
            "aria-label",
            tema === "dark"
                ? "Activar modo claro"
                : "Activar modo oscuro"
        );
    }
}

export function inicializarTema(): void {
    const temaGuardado =
        localStorage.getItem(THEME_KEY);

    const temaInicial: Tema =
        temaGuardado === "dark" ? "dark" : "light";

    aplicarTema(temaInicial);

    const botonTema =
        document.querySelector<HTMLButtonElement>("#btn-tema");

    if (!botonTema) return;

    botonTema.addEventListener("click", () => {
        const temaActual =
            document.documentElement.getAttribute("data-theme");

        const nuevoTema: Tema =
            temaActual === "dark" ? "light" : "dark";

        localStorage.setItem(THEME_KEY, nuevoTema);
        aplicarTema(nuevoTema);
    });
}
