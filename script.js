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

   