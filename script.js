document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form");
    

    const totalContainer = document.createElement("div");
    totalContainer.className = "total-container";
    totalContainer.style.marginTop = "20px";
    totalContainer.style.fontSize = "1.2rem";
    totalContainer.style.fontWeight = "bold";
    totalContainer.innerHTML = `Costo Total: $<span id="total-price">0</span>`;
    
    // Insertar el contenedor antes del botón de enviar
    const submitBtn = form.querySelector("input[type='submit']");
    form.insertBefore(totalContainer, submitBtn);

    // Precios de los monitores 
    const preciosMonitores = {
        "17": 1200,
        "19": 1500,
        "21": 1800,
        "24": 2200,
        "27": 3000,
        "32": 4500
    };

    // Precios de los accesorios 
    const preciosAccesorios = {
        "mouse": 250,
        "teclado": 350,
        "bocinas": 400,
        "webcam": 600,
        "ups": 1500,
        "alfombrilla": 150,
        "control-xbox": 900,
        "led-rgb": 200,
        "silla-gamer": 3500,
        "adaptador-wifi": 300,
        "hub-usb": 250,
        "audifonos": 500,
        "monitor-adicional": 2200,
        "soporte": 400,
        "ventilador": 150,
        "Microfono": 700,
        "lector-sd": 200,
        "cable-hdmi": 150,
        "base-refrigerante": 450,
        "cable-dp": 200
    };

    function calcularTotal() {
        let total = 0;

        // 1.  valor del Gabinete
        const gabineteSelect = document.querySelector(".Gabinete select").value;
        const preciosGabinetes = { "minitorre": 700, "torre": 1200, "desktop": 550, "gamer": 2500 };
        total += preciosGabinetes[gabineteSelect] || 0;

        // 2.  valor del Procesador
        const procesadorSelect = document.querySelector(".procesador select").value;
        const preciosProcesadores = { "celeron": 900, "i3": 1500, "i5": 3500, "i7": 5000 };
        total += preciosProcesadores[procesadorSelect] || 0;

        // 3.  valor del Disco Duro
        const discoSelect = document.querySelector(".unidad-almacenamiento select").value;
        const preciosDiscos = { "500gb": 500, "750gb": 800, "1tb": 1000, "250gb-ssd": 900, "500gb-ssd": 1300 };
        total += preciosDiscos[discoSelect] || 0;

        // 4. valor de la Memoria RAM
        const ramSelect = document.querySelector(".memorias-ram select").value;
        const preciosRam = { "4gb": 600, "8gb": 1050, "16gb": 1950, "32gb": 2700 };
        total += preciosRam[ramSelect] || 0;

        // 5.  valor del Monitor
        const monitorSelect = document.querySelector(".monitor select").value;
        total += preciosMonitores[monitorSelect] || 0;

        // 6. Sumar Accesorios seleccionados
        const accesoriosCheckboxes = document.querySelectorAll(".accesorios-checkbox input[type='checkbox']:checked");
        accesoriosCheckboxes.forEach(checkbox => {
            total += preciosAccesorios[checkbox.value] || 0;
        });

        // Mostrar el total 
        document.getElementById("total-price").textContent = total.toLocaleString();
    }

    // actualizar el total al instante
    form.addEventListener("change", calcularTotal);

    // Calcular el total al cargar la página 
    calcularTotal();
    
    // Evitar que la página se recargue 
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        alert("El costo total de tu configuración es: $" + document.getElementById("total-price").textContent);
    });
});