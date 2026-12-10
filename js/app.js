(() => {
  "use strict";

  /* =========================================================
     DATOS FICTICIOS DEL PROTOTIPO UNIECO
     ========================================================= */
  const DEFAULT_ROUTE = {
    origin: "Parque Kennedy, Miraflores",
    destination: "Campus UniEco, Surco",
    ai: {
      time: "18 min",
      distance: "4.8 km",
      co2: "-1.08 kg CO₂",
      co2Detail: "Frente a auto a gasolina (estimado IA)"
    },
    manual: {
      time: "20 min",
      distance: "4.8 km",
      co2: "-1.00 kg CO₂",
      co2Detail: "Cálculo manual estándar (208 g/km)"
    }
  };

  const CATEGORIES = [
    "Todas",
    "Transporte",
    "Acciones",
    "Actividades",
    "Energía",
    "Noticias"
  ];

  const POSTS = [
    {
      id: "post-1",
      title: "Ciclovías seguras para ir al campus sin estrés",
      category: "Transporte",
      date: "Hoy",
      type: "suggested",
      impact: "Ahorra hasta 4.5 kg CO₂ por semana",
      excerpt: "Cómo planificar horarios y puntos de estacionamiento seguro para pedalear a clases.",
      body: [
        "Cambiar tres viajes semanales en auto particular por bicicleta reduce de forma inmediata tus emisiones personales y evita la congestión en hora punta.",
        "Antes de salir, revisa la presión de las llantas, usa luces delantera y trasera visibles y ubica un estacionamiento vigilado dentro de tu facultad."
      ],
      source: "Fuente ficticia: Observatorio de Movilidad Activa UniEco (2026)."
    },
    {
      id: "post-2",
      title: "Reto 7 días sin plásticos de un solo uso",
      category: "Acciones",
      date: "Ayer",
      type: "suggested",
      impact: "Evita 18 envases descartables por semana",
      excerpt: "Un kit básico de botella metálica y cubiertos reutilizables en tu mochila marca la diferencia.",
      body: [
        "Gran parte de los residuos universitarios proviene de bebidas y comidas rápidas servidas en descartables.",
        "Llevar una botella reutilizable y un envase hermético compacto reduce residuos plásticos y suele ofrecer descuentos en cafeterías del campus."
      ],
      source: "Fuente ficticia: Red Estudiantil Cero Residuos (2026)."
    },
    {
      id: "post-3",
      title: "Apaga el consumo fantasma en tu escritorio",
      category: "Energía",
      date: "Hace 2 días",
      type: "suggested",
      impact: "Reduce hasta 10% tu recibo eléctrico mensual",
      excerpt: "Cargadores, monitores y parlantes siguen consumiendo energía incluso en modo suspensión.",
      body: [
        "Conectar laptop, monitor y lámpara a una regleta con interruptor permite cortar el consumo en espera con un solo gesto al terminar de estudiar.",
        "Complementar este hábito con focos LED de luz cálida o neutra disminuye la demanda eléctrica sin perder comodidad visual."
      ],
      source: "Fuente ficticia: Laboratorio de Eficiencia Doméstica UniEco (2026)."
    },
    {
      id: "post-4",
      title: "Taller comunitario de reparación de bicicletas",
      category: "Actividades",
      date: "Hace 3 días",
      type: "suggested",
      impact: "Extiende la vida útil de tu bici y fomenta movilidad limpia",
      excerpt: "Aprende a parchar cámaras, ajustar frenos y lubricar la cadena en 60 minutos.",
      body: [
        "El mantenimiento preventivo evita averías frecuentes que desmotivan el uso diario de la bicicleta.",
        "Este sábado se realizará una jornada abierta con herramientas compartidas para estudiantes y vecinos interesados en aprender mecánica básica."
      ],
      source: "Fuente ficticia: Colectivo BiciCampus (2026)."
    },
    {
      id: "post-5",
      title: "Nueva estación de carga solar y bicicleteros",
      category: "Noticias",
      date: "Hace 4 horas",
      type: "new",
      impact: "Capacidad para 80 bicicletas adicionales",
      excerpt: "Se habilitaron nuevos espacios techados con inflador manual libre cerca de la puerta norte.",
      body: [
        "La ampliación de estacionamientos seguros responde al incremento sostenido de estudiantes que eligen movilizarse en bicicleta.",
        "Además de los anclajes tipo U invertida, el módulo cuenta con paneles solares para iluminar el corredor nocturno."
      ],
      source: "Fuente ficticia: Boletín Campus Sostenible (2026)."
    },
    {
      id: "post-6",
      title: "Menú semanal bajo en carbono con presupuesto estudiantil",
      category: "Acciones",
      date: "Hace 1 día",
      type: "new",
      impact: "Hasta 35% menos huella alimentaria semanal",
      excerpt: "Incorporar menestras y verduras de estación dos días extra ahorra dinero y emisiones.",
      body: [
        "No hace falta cambiar toda tu dieta de golpe: sustituir algunas comidas con carnes rojas por platos basados en lentejas, garbanzos o quinua reduce significativamente el impacto ambiental.",
        "Comprar ingredientes locales de temporada también disminuye las emisiones asociadas al transporte refrigerado."
      ],
      source: "Fuente ficticia: Guía de Nutrición Climática UniEco (2026)."
    },
    {
      id: "post-7",
      title: "Jornada de limpieza y compostaje urbano",
      category: "Actividades",
      date: "Hace 2 días",
      type: "new",
      impact: "Recuperación estimada de 120 kg de residuos orgánicos",
      excerpt: "Participa en la recolección selectiva y aprende a iniciar una compostera casera sin olores.",
      body: [
        "Los restos de frutas y verduras representan una gran fracción de la basura doméstica que genera metano en rellenos sanitarios.",
        "Durante la actividad se entregará una guía práctica para equilibrar materia húmeda y seca en departamentos pequeños."
      ],
      source: "Fuente ficticia: Voluntariado Verde Universitario (2026)."
    },
    {
      id: "post-8",
      title: "Lima suma 12 km de señalización para ciclistas",
      category: "Noticias",
      date: "Hace 3 días",
      type: "new",
      impact: "Conexión más directa entre 4 distritos",
      excerpt: "La actualización incluye semáforos diferenciados y cruces de alta visibilidad en intersecciones clave.",
      body: [
        "La mejora de señalización horizontal y vertical busca reducir conflictos entre vehículos motorizados y ciclistas urbanos.",
        "Recuerda respetar siempre la prioridad peatonal y señalizar tus giros con anticipación."
      ],
      source: "Fuente ficticia: Crónica Urbana Sostenible (2026)."
    },
    {
      id: "post-9",
      title: "Cómo combinar bicicleta y transporte público",
      category: "Transporte",
      date: "Hace 4 días",
      type: "new",
      impact: "Reduce tiempos de viaje largos con mínima emisión",
      excerpt: "Alternativa intermodal para trayectos mayores a 10 kilómetros.",
      body: [
        "Si vives lejos del campus, pedalear el primer tramo hacia una estación troncal te permite evitar microbuses congestionados.",
        "Planifica tu punto de resguardo de bicicleta y calcula unos minutos extra para el trasbordo."
      ],
      source: "Fuente ficticia: Manual Intermodal UniEco (2026)."
    }
  ];

  const VOICE_SAMPLES = [
    "¿Cuánto CO₂ reduzco si cambio el auto por bicicleta para ir a la universidad?",
    "Dame consejos rápidos para bajar mi consumo eléctrico en casa esta semana.",
    "¿Qué acciones diarias tienen mayor impacto para bajar mi huella de carbono?"
  ];

  /* =========================================================
     ESTADO DE LA APLICACIÓN
     ========================================================= */
  const state = {
    activeView: "rutas",
    routeMode: "ai", // "ai" | "manual"
    routeDismissed: false,
    chatMode: "ai", // "ai" | "manual"
    voiceRecording: false,
    voiceSampleIndex: 0,
    lastVoiceTranscript: "",
    messageCounter: 0,
    recMode: "ai", // "ai" | "manual"
    searchQuery: "",
    activeCategory: "Todas",
    dismissedPostIds: [],
    lastDismissedPostId: null,
    savedPostIds: [],
    activeModalPostId: null,
    lastFocusedElement: null
  };

  /* =========================================================
     NAVEGACIÓN ENTRE LAS 3 PANTALLAS
     ========================================================= */
  const navButtons = document.querySelectorAll(".nav-btn");
  const screens = document.querySelectorAll(".screen");
  const globalStatus = document.getElementById("global-status");

  function switchView(viewName) {
    state.activeView = viewName;

    screens.forEach((screen) => {
      const isMatch = screen.id === `view-${viewName}`;
      screen.hidden = !isMatch;
      screen.classList.toggle("is-active", isMatch);
    });

    navButtons.forEach((btn) => {
      const isMatch = btn.dataset.view === viewName;
      btn.classList.toggle("is-active", isMatch);
      if (isMatch) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    });

    const labels = {
      rutas: "Sección Rutas en bicicleta activada.",
      chatbox: "Sección Chatbox Carboncin IA activada.",
      recomendaciones: "Sección Recomendaciones sostenibles activada."
    };
    globalStatus.textContent = labels[viewName] || "";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  navButtons.forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  /* =========================================================
     UTILIDAD DE ERRORES DE FORMULARIO ACCESIBLES
     ========================================================= */
  function setFieldError(inputEl, errorEl, message) {
    if (message) {
      inputEl.setAttribute("aria-invalid", "true");
      errorEl.textContent = `Error: ${message}`;
      errorEl.hidden = false;
    } else {
      inputEl.setAttribute("aria-invalid", "false");
      errorEl.textContent = "";
      errorEl.hidden = true;
    }
  }

  function showStatus(el, text) {
    el.textContent = text;
    el.hidden = !text;
  }

  /* =========================================================
     PANTALLA 1: RUTAS (MAPA SIMULADO + MÉTRICAS + IA)
     ========================================================= */
  const routeForm = document.getElementById("route-form");
  const originInput = document.getElementById("origin-input");
  const destinationInput = document.getElementById("destination-input");
  const originError = document.getElementById("origin-error");
  const destinationError = document.getElementById("destination-error");
  const resetRouteBtn = document.getElementById("reset-route-btn");

  const mapOriginLabel = document.getElementById("map-origin-label");
  const mapDestinationLabel = document.getElementById("map-destination-label");
  const metricTime = document.getElementById("metric-time");
  const metricDistance = document.getElementById("metric-distance");
  const metricCo2 = document.getElementById("metric-co2");
  const metricCo2Detail = document.getElementById("metric-co2-detail");

  const routeAiBadge = document.getElementById("route-ai-badge");
  const routeCriteriaBtn = document.getElementById("route-criteria-btn");
  const routeCriteriaPanel = document.getElementById("route-criteria-panel");
  const routeConfirmBtn = document.getElementById("route-confirm-btn");
  const routeDismissBtn = document.getElementById("route-dismiss-btn");
  const routeUndoBtn = document.getElementById("route-undo-btn");
  const routeModeBtn = document.getElementById("route-mode-btn");
  const routeStatus = document.getElementById("route-status");

  function truncateMapLabel(text) {
    return text.length > 26 ? `${text.slice(0, 24)}…` : text;
  }

  function renderRouteState() {
    const data = state.routeMode === "ai" ? DEFAULT_ROUTE.ai : DEFAULT_ROUTE.manual;
    metricTime.textContent = data.time;
    metricDistance.textContent = data.distance;
    metricCo2.textContent = data.co2;
    metricCo2Detail.textContent = data.co2Detail;

    if (state.routeMode === "ai") {
      routeAiBadge.textContent = "Sugerido por IA · Simulación";
      routeAiBadge.className = "ai-badge";
      routeModeBtn.textContent = "Cambiar a modo manual";
      routeDismissBtn.hidden = state.routeDismissed;
      routeUndoBtn.hidden = !state.routeDismissed;
    } else {
      routeAiBadge.textContent = "Modo manual activo";
      routeAiBadge.className = "manual-pill";
      routeModeBtn.textContent = "Activar sugerencia IA";
      routeDismissBtn.hidden = true;
      routeUndoBtn.hidden = true;
    }
  }

  routeForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const originVal = originInput.value.trim();
    const destVal = destinationInput.value.trim();
    let hasError = false;

    setFieldError(originInput, originError, "");
    setFieldError(destinationInput, destinationError, "");

    if (originVal.length < 3) {
      setFieldError(originInput, originError, "Ingresa un punto de origen de al menos 3 caracteres.");
      hasError = true;
    }
    if (destVal.length < 3) {
      setFieldError(destinationInput, destinationError, "Ingresa un punto de destino de al menos 3 caracteres.");
      hasError = true;
    }
    if (!hasError && originVal.toLowerCase() === destVal.toLowerCase()) {
      setFieldError(destinationInput, destinationError, "El destino debe ser distinto al punto de origen.");
      hasError = true;
    }

    if (hasError) {
      const firstInvalid = routeForm.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      showStatus(routeStatus, "Corrige los campos marcados para actualizar la ruta simulada.");
      return;
    }

    mapOriginLabel.textContent = truncateMapLabel(originVal);
    mapDestinationLabel.textContent = truncateMapLabel(destVal);
    showStatus(
      routeStatus,
      `Ruta ejemplo actualizada en el mapa simulado: ${originVal} → ${destVal}.`
    );
  });

  resetRouteBtn.addEventListener("click", () => {
    originInput.value = DEFAULT_ROUTE.origin;
    destinationInput.value = DEFAULT_ROUTE.destination;
    setFieldError(originInput, originError, "");
    setFieldError(destinationInput, destinationError, "");
    mapOriginLabel.textContent = DEFAULT_ROUTE.origin;
    mapDestinationLabel.textContent = DEFAULT_ROUTE.destination;
    showStatus(routeStatus, "Se restauró la ruta preestablecida de ejemplo.");
  });

  routeCriteriaBtn.addEventListener("click", () => {
    const isExpanded = routeCriteriaBtn.getAttribute("aria-expanded") === "true";
    routeCriteriaBtn.setAttribute("aria-expanded", String(!isExpanded));
    routeCriteriaPanel.hidden = isExpanded;
  });

  routeConfirmBtn.addEventListener("click", () => {
    showStatus(
      routeStatus,
      `Ruta confirmada manualmente (${originInput.value.trim()} → ${destinationInput.value.trim()}). Ahorro estimado registrado: ${metricCo2.textContent}.`
    );
  });

  routeDismissBtn.addEventListener("click", () => {
    state.routeDismissed = true;
    state.routeMode = "manual";
    renderRouteState();
    routeUndoBtn.hidden = false;
    showStatus(
      routeStatus,
      "Sugerencia de IA rechazada. Mostrando cálculo manual estándar. Puedes deshacer esta acción."
    );
  });

  routeUndoBtn.addEventListener("click", () => {
    state.routeDismissed = false;
    state.routeMode = "ai";
    renderRouteState();
    showStatus(routeStatus, "Se restauró la estimación sugerida por IA (simulación).");
  });

  routeModeBtn.addEventListener("click", () => {
    state.routeDismissed = false;
    state.routeMode = state.routeMode === "ai" ? "manual" : "ai";
    renderRouteState();
    showStatus(
      routeStatus,
      state.routeMode === "manual"
        ? "Modo manual activado: se muestran métricas base sin optimización IA."
        : "Modo asistido por IA (simulación) activado."
    );
  });

  /* =========================================================
     PANTALLA 2: CHATBOX — CARBONCIN IA
     ========================================================= */
  const chatForm = document.getElementById("chat-form");
  const chatInput = document.getElementById("chat-input");
  const chatError = document.getElementById("chat-error");
  const chatMessages = document.getElementById("chat-messages");
  const promptChips = document.querySelectorAll(".prompt-chip");

  const chatModeBtn = document.getElementById("chat-mode-btn");
  const chatAiBadge = document.getElementById("chat-ai-badge");
  const chatAiWorkspace = document.getElementById("chat-ai-workspace");
  const chatManualWorkspace = document.getElementById("chat-manual-workspace");
  const backToAiChatBtn = document.getElementById("back-to-ai-chat-btn");

  const voiceRecordBtn = document.getElementById("voice-record-btn");
  const voicePanel = document.getElementById("voice-panel");
  const voiceTranscriptPreview = document.getElementById("voice-transcript-preview");
  const voiceInsertBtn = document.getElementById("voice-insert-btn");
  const voiceSendAudioBtn = document.getElementById("voice-send-audio-btn");
  const voiceCancelBtn = document.getElementById("voice-cancel-btn");
  const voiceStatus = document.getElementById("voice-status");

  function generateCarboncinReply(userText) {
    const q = userText.toLowerCase();

    if (q.includes("bici") || q.includes("ruta") || q.includes("transporte") || q.includes("auto")) {
      return {
        text: "Si reemplazas 3 viajes de ida y vuelta de 4.8 km en auto por bicicleta, podrías evitar aproximadamente 6.4 kg de CO₂ a la semana. Revisa además los bicicleteros disponibles antes de confirmar tu plan.",
        criteria: "Simulación basada en factor promedio de 225 g CO₂/km para automóvil urbano frente a 0 g/km directo en bicicleta."
      };
    }

    if (q.includes("energ") || q.includes("luz") || q.includes("cuarto") || q.includes("eléctr") || q.includes("electr")) {
      return {
        text: "Tres acciones de alto retorno: 1) Usa una regleta con interruptor para cortar consumo fantasma nocturno; 2) Cambia focos incandescentes por LED; 3) Reduce el brillo del monitor y activa suspensión automática a los 5 minutos.",
        criteria: "Sugerencia generada por reglas simuladas de eficiencia doméstica para consumo estudiantil."
      };
    }

    if (q.includes("comida") || q.includes("lonchera") || q.includes("aliment") || q.includes("dieta")) {
      return {
        text: "Para una lonchera de baja huella: prioriza menestras, granos andinos y frutas de temporada en envases reutilizables. Evitar envases descartables y reducir carnes rojas dos veces por semana baja notablemente tu impacto.",
        criteria: "Basado en patrones simulados de alimentación sostenible y reducción de residuos plásticos."
      };
    }

    return {
      text: "Buena consulta. Como primer paso práctico, te sugiero combinar movilidad activa en trayectos cortos, desconectar cargadores en desuso y llevar botella reutilizable. ¿Quieres que te enfoque en transporte, energía o residuos?",
      criteria: "Respuesta general de simulación Carboncin IA cuando la consulta no coincide con un tema específico."
    };
  }

  function appendUserMessage(text, isAudio = false) {
    const article = document.createElement("article");
    article.className = "msg-article msg-user";

    const meta = document.createElement("div");
    meta.className = "msg-meta";
    meta.textContent = isAudio ? "Tú · Audio transcrito (simulación)" : "Tú";

    const p = document.createElement("p");
    p.className = "msg-text";
    p.textContent = text;

    article.append(meta, p);
    chatMessages.appendChild(article);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function appendAiMessage(replyObj) {
    state.messageCounter += 1;
    const msgId = `ai-msg-${state.messageCounter}`;

    const article = document.createElement("article");
    article.className = "msg-article msg-ai";
    article.id = msgId;

    const meta = document.createElement("div");
    meta.className = "msg-meta";

    const sender = document.createElement("span");
    sender.textContent = "Carboncin IA";

    const badge = document.createElement("span");
    badge.className = "ai-badge";
    badge.textContent = "Sugerido por IA · Simulación";

    meta.append(sender, badge);

    const p = document.createElement("p");
    p.className = "msg-text";
    p.textContent = replyObj.text;

    const criteriaBox = document.createElement("div");
    criteriaBox.className = "msg-criteria";
    criteriaBox.id = `${msgId}-criteria`;
    criteriaBox.hidden = true;
    criteriaBox.textContent = `Criterios: ${replyObj.criteria} Recuerda que esta respuesta es una simulación y puede contener imprecisiones.`;

    const statusNote = document.createElement("p");
    statusNote.className = "msg-status-note";
    statusNote.setAttribute("role", "status");
    statusNote.hidden = true;

    const actions = document.createElement("div");
    actions.className = "msg-actions";

    const btnCriteria = document.createElement("button");
    btnCriteria.type = "button";
    btnCriteria.className = "btn btn-secondary-soft btn-sm";
    btnCriteria.textContent = "Ver criterios";
    btnCriteria.setAttribute("aria-expanded", "false");
    btnCriteria.setAttribute("aria-controls", criteriaBox.id);

    const btnConfirm = document.createElement("button");
    btnConfirm.type = "button";
    btnConfirm.className = "btn btn-primary btn-sm";
    btnConfirm.textContent = "Confirmar acción";

    const btnReject = document.createElement("button");
    btnReject.type = "button";
    btnReject.className = "btn btn-outline btn-sm";
    btnReject.textContent = "Rechazar";

    const btnUndo = document.createElement("button");
    btnUndo.type = "button";
    btnUndo.className = "btn btn-outline btn-sm";
    btnUndo.textContent = "Deshacer";
    btnUndo.hidden = true;

    btnCriteria.addEventListener("click", () => {
      const expanded = btnCriteria.getAttribute("aria-expanded") === "true";
      btnCriteria.setAttribute("aria-expanded", String(!expanded));
      criteriaBox.hidden = expanded;
    });

    btnConfirm.addEventListener("click", () => {
      article.classList.remove("is-dismissed");
      btnReject.hidden = false;
      btnUndo.hidden = true;
      statusNote.textContent = "Confirmaste manualmente guardar esta recomendación en tu plan personal.";
      statusNote.hidden = false;
    });

    btnReject.addEventListener("click", () => {
      article.classList.add("is-dismissed");
      btnReject.hidden = true;
      btnUndo.hidden = false;
      statusNote.textContent = "Respuesta marcada como no útil y descartada. Puedes deshacerlo.";
      statusNote.hidden = false;
    });

    btnUndo.addEventListener("click", () => {
      article.classList.remove("is-dismissed");
      btnReject.hidden = false;
      btnUndo.hidden = true;
      statusNote.textContent = "Se restauró la respuesta de Carboncin IA.";
      statusNote.hidden = false;
    });

    actions.append(btnCriteria, btnConfirm, btnReject, btnUndo);
    article.append(meta, p, actions, criteriaBox, statusNote);
    chatMessages.appendChild(article);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function handleUserMessage(text, isAudio = false) {
    appendUserMessage(text, isAudio);
    const reply = generateCarboncinReply(text);
    window.setTimeout(() => {
      appendAiMessage(reply);
    }, 280);
  }

  chatForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = chatInput.value.trim();

    if (message.length < 2) {
      setFieldError(chatInput, chatError, "Escribe una consulta de al menos 2 caracteres antes de enviar.");
      chatInput.focus();
      return;
    }

    setFieldError(chatInput, chatError, "");
    chatInput.value = "";
    handleUserMessage(message, false);
  });

  promptChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      setFieldError(chatInput, chatError, "");
      handleUserMessage(chip.dataset.prompt, false);
    });
  });

  // Simulación de grabación y transcripción de audio
  voiceRecordBtn.addEventListener("click", () => {
    const sample = VOICE_SAMPLES[state.voiceSampleIndex % VOICE_SAMPLES.length];
    state.voiceSampleIndex += 1;
    state.lastVoiceTranscript = sample;

    voiceRecordBtn.setAttribute("aria-pressed", "true");
    voiceTranscriptPreview.textContent = `“${sample}”`;
    voicePanel.hidden = false;
    showStatus(
      voiceStatus,
      "Audio simulado capturado. Puedes editar la transcripción antes de enviarla o enviarla directamente."
    );
  });

  voiceInsertBtn.addEventListener("click", () => {
    chatInput.value = state.lastVoiceTranscript;
    voicePanel.hidden = true;
    voiceRecordBtn.setAttribute("aria-pressed", "false");
    showStatus(voiceStatus, "Transcripción insertada en el campo de texto para que puedas revisarla y editarla.");
    chatInput.focus();
  });

  voiceSendAudioBtn.addEventListener("click", () => {
    const transcript = state.lastVoiceTranscript;
    voicePanel.hidden = true;
    voiceRecordBtn.setAttribute("aria-pressed", "false");
    showStatus(voiceStatus, "Nota de audio simulada enviada a Carboncin IA.");
    handleUserMessage(transcript, true);
  });

  voiceCancelBtn.addEventListener("click", () => {
    voicePanel.hidden = true;
    voiceRecordBtn.setAttribute("aria-pressed", "false");
    showStatus(voiceStatus, "Grabación de audio simulada descartada.");
  });

  // Alternar Modo Manual en Chatbox
  function toggleChatMode(targetMode) {
    state.chatMode = targetMode;
    const isManual = state.chatMode === "manual";
    chatAiWorkspace.hidden = isManual;
    chatManualWorkspace.hidden = !isManual;
    chatModeBtn.textContent = isManual ? "Activar Carboncin IA" : "Cambiar a modo manual";
    chatAiBadge.textContent = isManual ? "Modo manual sin IA" : "Sugerido por IA · Simulación";
    chatAiBadge.className = isManual ? "manual-pill" : "ai-badge";
    globalStatus.textContent = isManual
      ? "Modo manual activado en Chatbox."
      : "Modo Carboncin IA (simulación) activado.";
  }

  chatModeBtn.addEventListener("click", () => {
    toggleChatMode(state.chatMode === "ai" ? "manual" : "ai");
  });

  backToAiChatBtn.addEventListener("click", () => toggleChatMode("ai"));

  /* =========================================================
     PANTALLA 3: RECOMENDACIONES, CARRUSELES Y MODAL
     ========================================================= */
  const searchForm = document.getElementById("search-form");
  const searchInput = document.getElementById("search-input");
  const searchError = document.getElementById("search-error");
  const voiceSearchBtn = document.getElementById("voice-search-btn");
  const searchStatus = document.getElementById("search-status");

  const recEmptyState = document.getElementById("rec-empty-state");
  const resetFiltersBtn = document.getElementById("reset-filters-btn");

  const recAiBadge = document.getElementById("rec-ai-badge");
  const recCriteriaBtn = document.getElementById("rec-criteria-btn");
  const recCriteriaPanel = document.getElementById("rec-criteria-panel");
  const recModeBtn = document.getElementById("rec-mode-btn");
  const recUndoBanner = document.getElementById("rec-undo-banner");
  const recUndoText = document.getElementById("rec-undo-text");
  const recUndoBtn = document.getElementById("rec-undo-btn");

  const suggestedCarousel = document.getElementById("suggested-carousel");
  const newCarousel = document.getElementById("new-carousel");
  const suggestedPrev = document.getElementById("suggested-prev");
  const suggestedNext = document.getElementById("suggested-next");
  const newPrev = document.getElementById("new-prev");
  const newNext = document.getElementById("new-next");
  const categoryList = document.getElementById("category-list");

  function createPostCard(post, isSuggestedRow) {
    const card = document.createElement("article");
    card.className = "post-card";

    const top = document.createElement("div");
    top.className = "post-card-top";

    const cat = document.createElement("span");
    cat.className = "post-cat-badge";
    cat.textContent = post.category;

    const date = document.createElement("span");
    date.className = "post-date";
    date.textContent = post.date;

    top.append(cat, date);

    const title = document.createElement("h3");
    title.className = "post-title";
    title.textContent = post.title;

    const excerpt = document.createElement("p");
    excerpt.className = "post-excerpt";
    excerpt.textContent = post.excerpt;

    const impact = document.createElement("p");
    impact.className = "post-impact";
    impact.textContent = post.impact;

    const actions = document.createElement("div");
    actions.className = "post-card-actions";

    const readBtn = document.createElement("button");
    readBtn.type = "button";
    readBtn.className = "btn btn-primary btn-sm";
    readBtn.textContent = "Leer post";
    readBtn.addEventListener("click", () => openPostModal(post, readBtn));

    actions.appendChild(readBtn);

    if (isSuggestedRow && state.recMode === "ai") {
      const dismissBtn = document.createElement("button");
      dismissBtn.type = "button";
      dismissBtn.className = "btn btn-outline btn-sm";
      dismissBtn.textContent = "Descartar";
      dismissBtn.addEventListener("click", () => {
        state.dismissedPostIds.push(post.id);
        state.lastDismissedPostId = post.id;
        recUndoText.textContent = `Se descartó “${post.title}” de tus sugerencias.`;
        recUndoBanner.hidden = false;
        renderRecommendations();
      });
      actions.appendChild(dismissBtn);
    }

    card.append(top, title, excerpt, impact, actions);
    return card;
  }

  function matchesFilters(post) {
    const matchesCategory =
      state.activeCategory === "Todas" || post.category === state.activeCategory;
    const query = state.searchQuery.trim().toLowerCase();
    const matchesQuery =
      !query ||
      post.title.toLowerCase().includes(query) ||
      post.excerpt.toLowerCase().includes(query) ||
      post.category.toLowerCase().includes(query);

    return matchesCategory && matchesQuery;
  }

  function renderRecommendations() {
    suggestedCarousel.innerHTML = "";
    newCarousel.innerHTML = "";

    let suggestedPosts = POSTS.filter(
      (p) => p.type === "suggested" && matchesFilters(p) && !state.dismissedPostIds.includes(p.id)
    );

    // En modo manual se muestran ordenados alfabéticamente sin personalización IA
    if (state.recMode === "manual") {
      suggestedPosts = POSTS.filter((p) => p.type === "suggested" && matchesFilters(p))
        .slice()
        .sort((a, b) => a.title.localeCompare(b.title));
    }

    const newPosts = POSTS.filter((p) => p.type === "new" && matchesFilters(p));

    const totalVisible = suggestedPosts.length + newPosts.length;
    recEmptyState.hidden = totalVisible > 0;

    if (suggestedPosts.length === 0) {
      const msg = document.createElement("p");
      msg.className = "screen-subtitle";
      msg.textContent = "No hay sugerencias disponibles para este filtro.";
      suggestedCarousel.appendChild(msg);
    } else {
      suggestedPosts.forEach((post) => {
        suggestedCarousel.appendChild(createPostCard(post, true));
      });
    }

    if (newPosts.length === 0) {
      const msg = document.createElement("p");
      msg.className = "screen-subtitle";
      msg.textContent = "No hay posts nuevos para este filtro.";
      newCarousel.appendChild(msg);
    } else {
      newPosts.forEach((post) => {
        newCarousel.appendChild(createPostCard(post, false));
      });
    }
  }

  function renderCategories() {
    categoryList.innerHTML = "";
    CATEGORIES.forEach((cat) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "category-btn";
      btn.textContent = cat;
      const isActive = state.activeCategory === cat;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));

      btn.addEventListener("click", () => {
        state.activeCategory = cat;
        renderCategories();
        renderRecommendations();
        showStatus(searchStatus, `Filtro de categoría aplicado: ${cat}.`);
      });

      li.appendChild(btn);
      categoryList.appendChild(li);
    });
  }

  function scrollCarousel(container, direction) {
    const step = Math.max(container.clientWidth * 0.8, 260);
    container.scrollBy({ left: direction * step, behavior: "smooth" });
  }

  suggestedPrev.addEventListener("click", () => scrollCarousel(suggestedCarousel, -1));
  suggestedNext.addEventListener("click", () => scrollCarousel(suggestedCarousel, 1));
  newPrev.addEventListener("click", () => scrollCarousel(newCarousel, -1));
  newNext.addEventListener("click", () => scrollCarousel(newCarousel, 1));

  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const val = searchInput.value.trim();

    if (val.length === 1) {
      setFieldError(searchInput, searchError, "Ingresa al menos 2 caracteres para buscar.");
      searchInput.focus();
      return;
    }

    setFieldError(searchInput, searchError, "");
    state.searchQuery = val;
    renderRecommendations();

    showStatus(
      searchStatus,
      val ? `Mostrando resultados para “${val}”.` : "Mostrando todas las publicaciones."
    );
  });

  searchInput.addEventListener("input", () => {
    setFieldError(searchInput, searchError, "");
    state.searchQuery = searchInput.value.trim();
    renderRecommendations();
  });

  voiceSearchBtn.addEventListener("click", () => {
    const voiceTerms = ["bicicleta", "energía", "plásticos", "compost"];
    const term = voiceTerms[Math.floor(Math.random() * voiceTerms.length)];
    searchInput.value = term;
    setFieldError(searchInput, searchError, "");
    state.searchQuery = term;
    renderRecommendations();
    showStatus(
      searchStatus,
      `Búsqueda por voz (simulación IA) detectó: “${term}”. Puedes editar el texto si deseas corregirlo.`
    );
  });

  resetFiltersBtn.addEventListener("click", () => {
    state.searchQuery = "";
    state.activeCategory = "Todas";
    state.dismissedPostIds = [];
    searchInput.value = "";
    setFieldError(searchInput, searchError, "");
    recUndoBanner.hidden = true;
    renderCategories();
    renderRecommendations();
    showStatus(searchStatus, "Filtros restablecidos. Se muestran todas las publicaciones.");
  });

  recCriteriaBtn.addEventListener("click", () => {
    const expanded = recCriteriaBtn.getAttribute("aria-expanded") === "true";
    recCriteriaBtn.setAttribute("aria-expanded", String(!expanded));
    recCriteriaPanel.hidden = expanded;
  });

  recModeBtn.addEventListener("click", () => {
    state.recMode = state.recMode === "ai" ? "manual" : "ai";
    const isManual = state.recMode === "manual";
    recAiBadge.textContent = isManual ? "Modo manual (orden A-Z)" : "Sugerido por IA · Simulación";
    recAiBadge.className = isManual ? "manual-pill" : "ai-badge";
    recModeBtn.textContent = isManual ? "Activar sugerencias IA" : "Cambiar a modo manual";
    renderRecommendations();
    showStatus(
      searchStatus,
      isManual
        ? "Modo manual activado: las tarjetas se ordenan alfabéticamente sin recomendación IA."
        : "Recomendador IA (simulación) activado."
    );
  });

  recUndoBtn.addEventListener("click", () => {
    if (state.lastDismissedPostId) {
      state.dismissedPostIds = state.dismissedPostIds.filter(
        (id) => id !== state.lastDismissedPostId
      );
      state.lastDismissedPostId = null;
      recUndoBanner.hidden = true;
      renderRecommendations();
      showStatus(searchStatus, "Sugerencia restaurada en la fila.");
    }
  });

  /* =========================================================
     MODAL ACCESIBLE PARA ARTÍCULOS
     ========================================================= */
  const postModal = document.getElementById("post-modal");
  const modalCategory = document.getElementById("modal-category");
  const modalAiTag = document.getElementById("modal-ai-tag");
  const modalTitle = document.getElementById("modal-title");
  const modalMeta = document.getElementById("modal-meta");
  const modalImpact = document.getElementById("modal-impact");
  const modalBody = document.getElementById("modal-body");
  const modalSource = document.getElementById("modal-source");
  const modalSaveBtn = document.getElementById("modal-save-btn");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalCloseFooterBtn = document.getElementById("modal-close-footer-btn");
  const modalStatus = document.getElementById("modal-status");

  function openPostModal(post, triggerElement) {
    state.activeModalPostId = post.id;
    state.lastFocusedElement = triggerElement;

    modalCategory.textContent = post.category;
    modalAiTag.hidden = !(post.type === "suggested" && state.recMode === "ai");
    modalTitle.textContent = post.title;
    modalMeta.textContent = `Publicado: ${post.date} · Categoría: ${post.category}`;
    modalImpact.textContent = post.impact;
    modalSource.textContent = post.source;

    modalBody.innerHTML = "";
    post.body.forEach((paragraph) => {
      const p = document.createElement("p");
      p.textContent = paragraph;
      modalBody.appendChild(p);
    });

    const isSaved = state.savedPostIds.includes(post.id);
    modalSaveBtn.textContent = isSaved ? "Guardado en tu lista ✓" : "Guardar artículo";
    showStatus(modalStatus, "");

    postModal.hidden = false;
    modalCloseBtn.focus();
  }

  function closePostModal() {
    postModal.hidden = true;
    state.activeModalPostId = null;
    if (state.lastFocusedElement) {
      state.lastFocusedElement.focus();
    }
  }

  modalSaveBtn.addEventListener("click", () => {
    const id = state.activeModalPostId;
    if (!id) return;

    if (state.savedPostIds.includes(id)) {
      state.savedPostIds = state.savedPostIds.filter((item) => item !== id);
      modalSaveBtn.textContent = "Guardar artículo";
      showStatus(modalStatus, "Artículo retirado de tu lista de guardados.");
    } else {
      state.savedPostIds.push(id);
      modalSaveBtn.textContent = "Guardado en tu lista ✓";
      showStatus(modalStatus, "Artículo guardado en tu lista local de la sesión.");
    }
  });

  modalCloseBtn.addEventListener("click", closePostModal);
  modalCloseFooterBtn.addEventListener("click", closePostModal);

  postModal.addEventListener("click", (event) => {
    if (event.target === postModal) {
      closePostModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !postModal.hidden) {
      closePostModal();
    }
  });

  /* =========================================================
     INICIALIZACIÓN DEL PROTOTIPO
     ========================================================= */
  renderRouteState();
  renderCategories();
  renderRecommendations();

  // Mensaje de bienvenida inicial de Carboncin IA
  appendAiMessage({
    text: "¡Hola! Soy Carboncin IA. Puedo ayudarte a estimar ahorros de CO₂ en tus trayectos en bicicleta o sugerirte acciones cotidianas sostenibles. Elige un ejemplo arriba o escribe tu duda.",
    criteria: "Mensaje inicial diseñado para orientar expectativas y mostrar el alcance del asistente."
  });
})();