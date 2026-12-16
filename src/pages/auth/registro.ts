import type { IUser } from "../../types/IUser.js";
import { registrarUsuario, existeMail } from "../../services/usuarioService.js";

const formulario =
    document.querySelector<HTMLFormElement>("#form-registro");

formulario?.addEventListener("submit", (event) => {

    event.preventDefault();

    const datos = new FormData(formulario);

    const mail = (datos.get("email") as string).trim();
    const celular = (datos.get("celular") as string).trim();

    // Validar celular
    const celularLimpio = celular.replace(/[\s()+.-]/g, "");

    if (!/^\d{8,15}$/.test(celularLimpio)) {
        alert("Ingrese un celular válido (entre 8 y 15 dígitos).");
        formulario.querySelector<HTMLInputElement>("#celular")?.focus();
        return;
    }

    // Validar email duplicado
    if (existeMail(mail)) {
        alert("Ese email ya está registrado.");
        return;
    }

    const usuario: IUser = {
        id: Date.now(),
        nombre: (datos.get("nombre") as string).trim(),
        apellido: (datos.get("apellido") as string).trim(),
        celular,
        mail,
        password: datos.get("password") as string,
        rol: "USUARIO"
    };

    registrarUsuario(usuario);

    alert("Usuario registrado correctamente.");

    window.location.href = "./login.html";

});