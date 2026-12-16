import { getUsuarioLogueado } from "./auth.js";

export function protegerAdmin(): boolean {

    const usuario = getUsuarioLogueado();

    if (!usuario || usuario.rol !== "ADMIN") {

        alert("No tiene permisos para acceder.");

        window.location.replace("/index.html");

        return false;
    }

    return true;
}
