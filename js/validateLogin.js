document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("homeForm");
  const loginButton = document.getElementById("loginButton");
  const mainContainer = document.getElementById("mainContainer");
  const tryAgainButton = document.getElementById("tryAgainButton");
  const phoneInput = form.querySelector("#phoneNumber");

  // 💡 Formatear número dinámicamente
  phoneInput.addEventListener("input", () => {
    let numero = phoneInput.value.replace(/\D/g, ""); // solo números

    if (numero.length > 10) {
      numero = numero.substr(0, 10);
    }

    if (numero.length > 6) {
      numero = numero.replace(/(\d{3})(\d{3})(\d{0,4})/, "$1 $2 $3");
    } else if (numero.length > 3) {
      numero = numero.replace(/(\d{3})(\d{0,3})/, "$1 $2");
    }

    phoneInput.value = numero;
    actualizarEstadoBoton(); // actualizar al tipear
  });

  // ✅ Validación del número
  function LoginValidation(form) {
    const phone = form.querySelector("#phoneNumber").value.replace(/\D/g, "");
    return phone.length === 10;
  }

  // ⚙️ Actualiza el estado del botón de envío
  const actualizarEstadoBoton = () => {
    loginButton.disabled = !LoginValidation(form);
  };

  // Detectar apertura del teclado (visualViewport)
  function handleVisualViewport() {
    if (window.visualViewport) {
      if (window.visualViewport.height < window.innerHeight) {
        mainContainer.classList.add("keyboard-open");
      } else {
        mainContainer.classList.remove("keyboard-open");
      }
    }
  }

  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", handleVisualViewport);
  }

  tryAgainButton?.addEventListener("click", () => {
    window.location.reload();
  });

  form.addEventListener("submit", (event) => event.preventDefault());

  form.addEventListener("input", actualizarEstadoBoton);

  loginButton.addEventListener("click", (event) => {
    event.preventDefault();

    const rawPhone = phoneInput.value.replace(/\D/g, "");
    const errorMessage = document.querySelector(".errorMessage");

    if (!rawPhone.startsWith("3")) {
      errorMessage.style.opacity = "1";
      errorMessage.style.transform = "translateY(-20px)";
      setTimeout(() => {
        errorMessage.style.opacity = "0";
        errorMessage.style.transform = "translateY(20px)";
      }, 5000);
      return;
    }

    if (LoginValidation(form)) {
      // Guardar en localStorage
      const formData = JSON.parse(localStorage.getItem("formData")) || {};
      formData.phoneNumber = rawPhone;
      localStorage.setItem("formData", JSON.stringify(formData));

      // Redirigir
      window.location.href = `celular.php?phone=${rawPhone}`;
    }
  });

  // Spinner inicial (opcional)
  setTimeout(() => {
    const initialLoading = document.querySelector(".initial-loading");
    if (initialLoading) {
      initialLoading.style.display = "none";
    }
  }, 6000);
});
