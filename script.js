const modoImagenes = "remoto";

const perros = [
  {
    id: "golden",
    nombre: "Golden Retriever",
    imagenRemota: "https://commons.wikimedia.org/wiki/Special:FilePath/Golden_Retriever_2020_7.jpg",
    imagenLocal: "assets/images/animales/golden_retriever.jpg",
    alt: "Golden Retriever descansando sobre el césped",
    resumen: "Es una raza sociable, equilibrada y muy receptiva al entrenamiento. Suele adaptarse bien a entornos familiares y requiere actividad diaria para mantenerse en buena condición física.",
    etiquetas: ["Sociable", "Activo", "Aprendizaje rápido"],
    caracteristicas: [
      "Temperamento amable y estable.",
      "Necesita juego, paseos y estimulación mental.",
      "Suele destacar en obediencia y trabajo en compañía."
    ],
    alimentacion: "Conviene ofrecer alimento balanceado para razas medianas o grandes, con raciones ajustadas a su edad y nivel de actividad. El control del peso es importante para proteger articulaciones y mantener un buen rendimiento diario."
  },
  {
    id: "pastor-aleman",
    nombre: "Pastor Alemán",
    imagenRemota: "https://commons.wikimedia.org/wiki/Special:FilePath/20110425_German_Shepherd_Dog_8505.jpg",
    imagenLocal: "assets/images/animales/german_shepherd.jpg",
    alt: "Pastor Alemán de pie en exterior",
    resumen: "Es una raza segura, atenta y con gran disposición al trabajo. Requiere ejercicio, rutinas claras y manejo constante para canalizar su energía y concentración.",
    etiquetas: ["Leal", "Vigilante", "Enérgico"],
    caracteristicas: [
      "Aprende con rapidez y responde bien a la guía estructurada.",
      "Necesita actividad física regular y retos mentales.",
      "Suele desarrollar un vínculo fuerte con su familia."
    ],
    alimentacion: "Se recomienda una dieta completa adaptada a su tamaño, masa muscular y gasto energético. La distribución de porciones debe ayudar a conservar una condición corporal estable sin excesos."
  },
  {
    id: "labrador",
    nombre: "Labrador Retriever",
    imagenRemota: "https://commons.wikimedia.org/wiki/Special:FilePath/Labrador_Retriever_Dog.jpg",
    imagenLocal: "assets/images/animales/labrador.jpg",
    alt: "Labrador Retriever negro recostado",
    resumen: "Es una raza cariñosa, activa y muy cercana a las personas. Disfruta del ejercicio, del juego y de las rutinas donde pueda interactuar de forma constante.",
    etiquetas: ["Afectuoso", "Dinámico", "Familiar"],
    caracteristicas: [
      "Alta afinidad con actividades al aire libre.",
      "Necesita mantener el peso bajo control.",
      "Se adapta bien a ambientes con estimulación y compañía."
    ],
    alimentacion: "Debe recibir alimento balanceado con porciones medidas, ya que suele mostrar buen apetito. El agua fresca y una rutina de ejercicio son claves para sostener su bienestar."
  },
  {
    id: "beagle",
    nombre: "Beagle",
    imagenRemota: "https://commons.wikimedia.org/wiki/Special:FilePath/Dog_beagle.jpg",
    imagenLocal: "assets/images/animales/beagle.jpg",
    alt: "Perro Beagle en posición de pie",
    resumen: "Es una raza curiosa, alegre y con marcada tendencia a explorar mediante el olfato. Necesita actividad y un entorno seguro para canalizar su energía.",
    etiquetas: ["Curioso", "Juguetón", "Explorador"],
    caracteristicas: [
      "Disfruta recorridos, juegos y enriquecimiento olfativo.",
      "Suele ser sociable con personas y otros perros.",
      "Responde mejor a rutinas constantes y guía amable."
    ],
    alimentacion: "Es útil ofrecer raciones bien definidas y evitar excesos entre comidas. Un plan balanceado y supervisado ayuda a prevenir el aumento de peso."
  }
];

const gatos = [
  {
    id: "siames",
    nombre: "Siamés",
    imagenRemota: "https://commons.wikimedia.org/wiki/Special:FilePath/Niobe050905-Siamese_Cat.jpeg",
    imagenLocal: "assets/images/animales/siamese.jpg",
    alt: "Gato siamés sentado",
    resumen: "Es un gato expresivo, activo y muy cercano a su núcleo familiar. Suele buscar interacción frecuente y responde bien a ambientes con estímulos y compañía.",
    etiquetas: ["Comunicativo", "Ágil", "Sociable"],
    caracteristicas: [
      "Tiende a vocalizar y participar en la vida diaria del hogar.",
      "Aprecia el juego y la interacción constante.",
      "Se beneficia de rutinas, rascadores y espacios de altura."
    ],
    alimentacion: "Debe recibir alimento formulado para gatos, con porciones acordes a su condición corporal y nivel de actividad. La hidratación diaria merece atención especial."
  },
  {
    id: "maine-coon",
    nombre: "Maine Coon",
    imagenRemota: "https://commons.wikimedia.org/wiki/Special:FilePath/Maine_Coon_female.jpg",
    imagenLocal: "assets/images/animales/maine_coon.jpg",
    alt: "Gato Maine Coon de pelaje largo",
    resumen: "Es un gato grande, tranquilo y de trato afable. Suele combinar presencia robusta con un comportamiento equilibrado y juguetón.",
    etiquetas: ["Robusto", "Sereno", "Afectuoso"],
    caracteristicas: [
      "Necesita cepillado frecuente por la longitud del pelaje.",
      "Agradece espacios amplios y enriquecimiento ambiental.",
      "Suele adaptarse bien a la convivencia familiar."
    ],
    alimentacion: "Conviene ofrecer una dieta completa que acompañe su tamaño y mantenimiento muscular, con raciones controladas y seguimiento del peso."
  },
  {
    id: "persa",
    nombre: "Persa",
    imagenRemota: "https://commons.wikimedia.org/wiki/Special:FilePath/GatoPersa.jpg",
    imagenLocal: "assets/images/animales/persian.jpg",
    alt: "Gato persa de pelaje abundante",
    resumen: "Es un gato de comportamiento calmado, que suele preferir ambientes tranquilos y rutinas estables. El cuidado del pelaje es una parte importante de su bienestar diario.",
    etiquetas: ["Tranquilo", "Pelaje abundante", "Rutina estable"],
    caracteristicas: [
      "Requiere cepillado regular para mantener el manto en buen estado.",
      "Suele disfrutar entornos silenciosos y cómodos.",
      "Necesita observación frecuente de su higiene facial."
    ],
    alimentacion: "Se recomienda alimento balanceado ajustado a su edad y condición corporal, junto con agua fresca y vigilancia de la ingestión diaria."
  },
  {
    id: "bengali",
    nombre: "Bengalí",
    imagenRemota: "https://commons.wikimedia.org/wiki/Special:FilePath/A_Bengal_Cat.jpg",
    imagenLocal: "assets/images/animales/bengal.jpg",
    alt: "Gato bengalí con patrón moteado",
    resumen: "Es una raza atlética, curiosa y muy activa. Suele necesitar juego estructurado, exploración y un ambiente con múltiples estímulos.",
    etiquetas: ["Atlético", "Activo", "Curioso"],
    caracteristicas: [
      "Demanda interacción y enriquecimiento ambiental constante.",
      "Aprecia juegos de persecución y retos de movimiento.",
      "Suele mostrar gran agilidad y curiosidad por el entorno."
    ],
    alimentacion: "Funciona mejor con una dieta completa para felinos y horarios claros de alimentación, cuidando la hidratación y el equilibrio entre aporte energético y actividad."
  }
];

function obtenerImagen(item) {
  return modoImagenes === "local" ? item.imagenLocal : item.imagenRemota;
}

function crearSelector(lista, contenedorId, panelId) {
  const contenedor = document.getElementById(contenedorId);
  const panel = document.getElementById(panelId);

  if (!contenedor || !panel) {
    return;
  }

  lista.forEach((item, index) => {
    const boton = document.createElement("button");
    boton.className = "breed-button";
    boton.type = "button";
    boton.textContent = item.nombre;
    boton.dataset.id = item.id;

    boton.addEventListener("click", () => {
      document.querySelectorAll(`#${contenedorId} .breed-button`).forEach((btn) => btn.classList.remove("active"));
      boton.classList.add("active");
      renderizarRaza(item, panel);
    });

    contenedor.appendChild(boton);

    if (index === 0) {
      boton.classList.add("active");
      renderizarRaza(item, panel);
    }
  });
}

function renderizarRaza(item, panel) {
  panel.innerHTML = `
    <div class="breed-visual">
      <img src="${obtenerImagen(item)}" alt="${item.alt}" loading="lazy">
    </div>
    <div class="breed-copy">
      <div class="breed-tags">
        ${item.etiquetas.map((etiqueta) => `<span>${etiqueta}</span>`).join("")}
      </div>
      <h3>${item.nombre}</h3>
      <p>${item.resumen}</p>
      <ul>
        ${item.caracteristicas.map((dato) => `<li>${dato}</li>`).join("")}
      </ul>
      <p><strong>Alimentación:</strong> ${item.alimentacion}</p>
    </div>
  `;
}

crearSelector(perros, "dog-buttons", "dog-display");
crearSelector(gatos, "cat-buttons", "cat-display");
