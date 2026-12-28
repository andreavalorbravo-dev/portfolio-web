/* Fondo animado: fragmentos de codigo que se escriben solos, muy tenues,
   detras del contenido. Respeta "reducir movimiento" (se muestran quietos). */
(function () {
  var SNIPPETS = [
    "# servidor del robot (Flask)\n" +
    "@app.route('/modo', methods=['POST'])\n" +
    "def cambiar_modo():\n" +
    "    modo = request.json['modo']\n" +
    "    robot.set_modo(modo)\n" +
    "    return jsonify(ok=True, modo=modo)",

    "// app de control (Flutter)\n" +
    "Future<void> enviarComando(String cmd) async {\n" +
    "  final res = await http.post(\n" +
    "    Uri.parse('$api/comando'),\n" +
    "    body: jsonEncode({'cmd': cmd}),\n" +
    "  );\n" +
    "  if (res.statusCode != 200) throw Error();\n" +
    "}",

    "// motores (Arduino)\n" +
    "void loop() {\n" +
    "  if (Serial.available()) {\n" +
    "    char c = Serial.read();\n" +
    "    if (c == 'F') avanzar(velocidad);\n" +
    "    else if (c == 'S') parar();\n" +
    "  }\n" +
    "}",

    "# lectura EEG\n" +
    "for paquete in casco.leer():\n" +
    "    atencion = paquete.attention\n" +
    "    if atencion > UMBRAL:\n" +
    "        enviar('F')\n" +
    "    elif paquete.blink:\n" +
    "        enviar('S')",

    "// puente Bluetooth (Node.js)\n" +
    "socket.on('data', (buf) => {\n" +
    "  const datos = JSON.parse(buf);\n" +
    "  io.emit('eeg', datos);\n" +
    "});",

    "SELECT equipo, AVG(puntos) AS media\n" +
    "FROM partidos\n" +
    "WHERE temporada = '2025-26'\n" +
    "GROUP BY equipo\n" +
    "ORDER BY media DESC;",

    "model = RandomForestClassifier(n_estimators=200)\n" +
    "model.fit(X_train, y_train)\n" +
    "pred = model.predict(X_test)\n" +
    "print(f'accuracy: {accuracy_score(y_test, pred):.2f}')"
  ];

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var bg = document.createElement("div");
  bg.className = "code-bg";
  bg.setAttribute("aria-hidden", "true");
  document.body.prepend(bg);

  // Huecos donde aparece codigo (en % de la pantalla)
  var SLOTS = [
    { x: 3, y: 8 }, { x: 62, y: 6 }, { x: 6, y: 52 }, { x: 58, y: 48 }, { x: 30, y: 78 }
  ];
  var next = Math.floor(Math.random() * SNIPPETS.length);

  function slotCount() { return window.innerWidth < 720 ? 2 : SLOTS.length; }

  function startPanel(slot, delay) {
    var pre = document.createElement("pre");
    pre.style.left = (slot.x + Math.random() * 4) + "%";
    pre.style.top = (slot.y + Math.random() * 4) + "%";
    bg.appendChild(pre);
    var text = SNIPPETS[next++ % SNIPPETS.length];

    if (reduce) { pre.textContent = text; return; }

    var cursor = document.createElement("span");
    cursor.className = "cb-cursor";
    var typed = document.createTextNode("");
    pre.appendChild(typed);
    pre.appendChild(cursor);

    var i = 0;
    function type() {
      if (i < text.length) {
        typed.data += text[i++];
        setTimeout(type, text[i - 1] === "\n" ? 260 : 28 + Math.random() * 55);
      } else {
        setTimeout(function () {
          pre.classList.add("cb-out");
          setTimeout(function () { pre.remove(); startPanel(slot, 0); }, 1200);
        }, 3500 + Math.random() * 3000);
      }
    }
    setTimeout(type, delay);
  }

  var n = slotCount();
  for (var s = 0; s < n; s++) startPanel(SLOTS[s], s * 1400);
})();
