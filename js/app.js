
/* =====================================
   24 DÍAS DE MAGIA
   Aplicación principal - Navidad 2026
===================================== */

const calendars = {
  pareja: {
    title: "Nuestro rincón especial ❤️",
    description: "24 días para celebrar nuestra historia."
  },

  familia: {
    title: "Navidad en familia 🏡",
    description: "24 días para compartir momentos bonitos."
  },

  amigos: {
    title: "Navidad entre amigos 🎁",
    description: "24 días de risas, recuerdos y sorpresas."
  }
};

// Obtener fecha de Colombia
function getColombiaDate() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Bogota",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date());

  const values = {};

  parts.forEach(part => {
    values[part.type] = part.value;
  });

  return {
    year: Number(values.year),
    month: Number(values.month),
    day: Number(values.day)
  };
}

// Mensaje de bienvenida
function updateWelcome() {
  const date = getColombiaDate();
  const message = document.getElementById("today-message");

  if (date.year !== 2026) {
    message.textContent = "La magia de Navidad 2026 te espera";
  } else if (date.month === 11) {
    message.textContent = "Diciembre está por comenzar ✨";
  } else if (date.month === 12 && date.day <= 24) {
    message.textContent = `Hoy es ${date.day} de diciembre 🎄`;
  } else {
    message.textContent = "La magia de diciembre continúa ❤️";
  }
}

// Elementos de las ventanas
const calendarModal = document.getElementById("calendar-modal");
const surpriseModal = document.getElementById("surprise-modal");
const daysGrid = document.getElementById("days-grid");

// Abrir calendario
function openCalendar(calendarId) {
  const calendar = calendars[calendarId];

  if (!calendar) return;

  document.getElementById("modal-title").textContent =
    calendar.title;

  document.getElementById("modal-description").textContent =
    calendar.description;

  daysGrid.innerHTML = "";

  for (let day = 1; day <= 24; day++) {
    const button = document.createElement("button");

    button.className = "day-card";
    button.type = "button";

    const date = getColombiaDate();

    const isUnlocked =
      date.year === 2026 &&
      date.month === 12 &&
      day <= date.day;

    button.textContent = isUnlocked
      ? `🎁 ${day}`
      : `🔒 ${day}`;

    button.disabled = !isUnlocked;

    if (isUnlocked) {
      button.classList.add("available");

      button.addEventListener("click", () => {
        openSurprise(day);
      });
    }

    daysGrid.appendChild(button);
  }

  calendarModal.classList.add("active");
  calendarModal.setAttribute("aria-hidden", "false");
}

// Contenido provisional de las sorpresas
function openSurprise(day) {
  const titles = {
    1: "¡La magia comienza!",
    2: "Un pequeño recuerdo",
    3: "Hoy tenemos un reto",
    4: "Una sorpresa para ti"
  };

  const messages = {
    1: "Bienvenido a 24 Días de Magia. Hemos preparado este espacio con muchísimo cariño. ¡Que comience la aventura!",
    2: "Los momentos más bonitos merecen ser recordados. Hoy es un buen día para crear uno nuevo.",
    3: "Tu misión de hoy es regalarle una sonrisa a alguien especial.",
    4: "A veces los pequeños detalles son los regalos más grandes."
  };

  document.getElementById("surprise-day").textContent =
    `DÍA ${day}`;

  document.getElementById("surprise-title").textContent =
    titles[day] || "¡Una nueva sorpresa!";

  document.getElementById("surprise-message").textContent =
    messages[day] || "Hoy también es un buen día para compartir magia.";

  surpriseModal.classList.add("active");
  surpriseModal.setAttribute("aria-hidden", "false");
}

// Eventos de las puertas
document.querySelectorAll("[data-calendar]").forEach(button => {
  button.addEventListener("click", () => {
    openCalendar(button.dataset.calendar);
  });
});

// Cerrar ventanas
function closeModal(modal) {
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
}

document.getElementById("close-modal").addEventListener("click", () => {
  closeModal(calendarModal);
});

document.getElementById("close-surprise").addEventListener("click", () => {
  closeModal(surpriseModal);
});

// Cerrar haciendo clic fuera
[calendarModal, surpriseModal].forEach(modal => {
  modal.addEventListener("click", event => {
    if (event.target === modal) {
      closeModal(modal);
    }
  });
});

// Cerrar con Escape
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeModal(calendarModal);
    closeModal(surpriseModal);
  }
});

// Iniciar aplicación
updateWelcome();
