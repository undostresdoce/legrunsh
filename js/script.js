document.addEventListener('DOMContentLoaded', () => {
  const calendarMessages = [
    "¡Feliz 1 de diciembre! 🎄", "Hoy regala una sonrisa 😊", "Haz una buena acción 💖",
    "Decora tu espacio y hazlo tuyo", "Comparte un chocolate 🍫", "Escucha tu canción navideña favorita 🎶",
    "Haz una llamada para desear un buen día", "Escribe tus metas para el nuevo año 📝",
    "Haz una manualidad navideña ✂️", "Prepara galletas 🎂", "Lee un cuento navideño 📖",
    "Haz una pausa y respira 🌟", " Realiza un voluntariado", "Haz una lista de gratitud 🙏",
    "Ve una película navideña 🎬", "Regala algo hecho por ti 🎨", "Haz un gesto amable 🤝",
    "Decora el árbol 🎄", "Haz un brindis simbólico 🥂", "Escucha villancicos 🎵",
    "Haz un dibujo navideño 🖍️", "Abraza a alguien 🤗", "Crea un adorno 🎀", "¡Feliz Navidad! 🎅"
  ];

  const grinchMessages = [
    "¿Otra vez villancicos? 😒", "No me hables de galletas 🎄", "¿Regalos? Prefiero silencio 🎁",
    "Hoy no es mi día 🎅", "¡Bah, humbug! 😈", "¿Decoraciones? Qué desperdicio 🎀",
    "Mi plan: evitar humanos 🤖", "¿Navidad? Solo si hay memes 📱", "Prefiero el 26 de diciembre 🧊",
    "No me obligues a sonreír 😑", "¿Cena familiar? Paso 🙃", "Mi adorno favorito: el apagón 💡",
    "¿Felicidad? Solo en memes 🐸", "Hoy: evitar todo lo rojo 🚫", "Mi árbol está en huelga 🌲",
    "¿Brindis? Solo con sarcasmo 🍷", "Villancicos en mute 🔇", "Mi regalo ideal: soledad 🎁",
    "¿Fotos navideñas? No gracias 📸", "¡Grinch mode ON! 🟢"
  ];

  let grinchCount = 0;

  function createCards(messages, containerId) {
    const container = document.getElementById(containerId);
    messages.forEach((msg, i) => {
      const card = document.createElement('div');
      card.classList.add('card');
      card.innerHTML = `<div class="day">${i + 1}</div><div class="message">${msg}</div>`;
      card.addEventListener('click', () => {
        card.classList.toggle('revealed');
        gsap.fromTo(card, { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6 });
      });
      container.appendChild(card);
    });

    gsap.from(container.children, {
      opacity: 0,
      y: 50,
      stagger: 0.1,
      duration: 1,
      ease: "power2.out"
    });
  }

  createCards(calendarMessages, 'calendar');

  document.getElementById('revealAll').addEventListener('click', () => {
    const allCards = document.querySelectorAll('.calendar-section .card');
    allCards.forEach(card => {
      card.classList.add('revealed');
      gsap.fromTo(card, { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6 });
    });

    gsap.to('#revealAll', {
      rotation: 360,
      scale: 1.2,
      duration: 0.5,
      yoyo: true,
      repeat: 1
    });
  });

  document.getElementById('grinchTrigger').addEventListener('click', () => {
    const respuesta = confirm("¿Eres un verdadero Grinch?");
    if (respuesta) {
      grinchCount++;
      document.getElementById('grinchCount').textContent = `Grinches detectados: ${grinchCount}`;

      const grinchSection = document.querySelector('.grinch-section');
      grinchSection.style.display = 'block';

      gsap.from(grinchSection, {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "power2.out"
      });

      createCards(grinchMessages, 'grinch');

      // Cambiar estilo global a verde/blanco
      document.body.style.backgroundColor = "#003300";
      document.body.style.color = "#ffffff";
      document.querySelector('header').style.backgroundColor = "rgba(0, 0, 0, 0.7)";
      document.querySelector('footer').style.backgroundColor = "#004400";
    } else {
      alert("¡Entonces quédate con el espíritu navideño! 🎄");
    }
  });
});
