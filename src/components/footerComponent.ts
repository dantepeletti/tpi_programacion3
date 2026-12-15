
export function renderFooter(): void {

    const footer = document.createElement("footer");

    footer.classList.add("footer");

    footer.innerHTML = `
        <div class="footer-contenido">

            <div class="footer-info">

                <img src="/img/pizza.png" alt="Logo FoodStore" class="footer-logo">

                <div>
                    <h2>FoodStore</h2>
                    <p>Tu lugar para disfrutar de buena comida.</p>
                </div>

            </div>

            <div class="footer-enlaces">
                <h3>Enlaces</h3>
                <a href="/index.html">Inicio</a>
            </div>

            <div class="footer-redes">

                <a href="#" target="_blank" aria-label="Instagram">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <rect x="3" y="3" width="18" height="18" rx="5"
                            fill="none" stroke="currentColor" stroke-width="2"/>
                        <circle cx="12" cy="12" r="4"
                            fill="none" stroke="currentColor" stroke-width="2"/>
                        <circle cx="18" cy="6" r="1.2" fill="currentColor"/>
                    </svg>
                </a>

                <a href="#" target="_blank" aria-label="X">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-5-7.5L5.4 22H2.2l7.3-8.4L1.7 2h6.5l4.5 6.9L18.9 2Zm-1.1 18h1.7L7.2 3.9H5.4L17.8 20Z"
                            fill="currentColor"/>
                    </svg>
                </a>

                <a href="#" target="_blank" aria-label="Facebook">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M13.5 22v-8h2.8l.4-3.1h-3.2v-2c0-.9.3-1.5 1.6-1.5h1.7V4.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V14h2.8v8h3.4Z"
                            fill="currentColor"/>
                    </svg>
                </a>

            </div>

        </div>

        <div class="footer-copy">
            <p>© ${new Date().getFullYear()} FoodStore. Todos los derechos reservados.</p>
        </div>
    `;

    document.body.appendChild(footer);

}