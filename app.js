(() => {
  /* DATA CURADA DE TUS ARCHIVOS REALES */
  const BARRIO_SERIES = [
    { src: "assets/series-barrio/barrio_05.jpg", title: "01 · Portones abiertos al taller", desc: "El taller de mecánica se abre al andén y convierte la entrada en punto de encuentro." },
    { src: "assets/series-barrio/barrio_01.jpg", title: "02 · Habitar la banca", desc: "Pausa solitaria en la banca pública frente a las fachadas y jardines de barrio." },
    { src: "assets/series-barrio/barrio_02.jpg", title: "03 · Oficio tras el umbral", desc: "Carpintería observada desde la calle a través del marco oscuro del portón." },
    { src: "assets/series-barrio/barrio_03.jpg", title: "04 · Esquina y tienda", desc: "Conversación cotidiana en la acera junto al muro amarillo y la motocicleta." },
    { src: "assets/series-barrio/barrio_04.jpg", title: "05 · Mecedora sobre el andén", desc: "La sala sale a tomar el sol en la acera mientras un gato cruza la calle." }
  ];

  const GUITAR_PARTS = [
    {
      src: "assets/series-guitarra/45-_DSC2482.jpg",
      title: "01 · El Cuerpo (Torso Sunburst)",
      desc: "El mapa completo del escenario: madera que abraza el pulso y guarda la memoria de cada acorde antes de tocar una sola cuerda."
    },
    {
      src: "assets/series-guitarra/46-_DSC2483.jpg",
      title: "02 · El Clavijero y las Clavijas",
      desc: "Seis pequeñas orejas de metal esperando turno: un cuarto de vuelta separa la calma afinada de una travesura sonora."
    },
    {
      src: "assets/series-guitarra/47-_DSC2517.jpg",
      title: "03 · El Golpeador Nacarado y las Pastillas",
      desc: "Un escudo perlado donde vigilan micrófonos magnéticos, traduciendo en silencio cualquier chispa de los dedos en electricidad."
    },
    {
      src: "assets/series-guitarra/48-_DSC2522.jpg",
      title: "04 · El Jack de Salida",
      desc: "La pequeña puerta secreta de cromo por donde la guitarra se escapa del cuarto y se convierte en ruido feliz."
    },
    {
      src: "assets/series-guitarra/49-_DSC2523.jpg",
      title: "05 · El Puente y las Selletas",
      desc: "Seis diminutos trampolines metálicos aguantando la respiración y la tensión exacta para que nada salga volando."
    },
    {
      src: "assets/series-guitarra/50-_DSC2528.jpg",
      title: "06 · Los Potenciómetros",
      desc: "Perillas de mando para jugar a subir el vértigo, suavizar el filo o esconder la canción detrás del volumen."
    },
    {
      src: "assets/series-guitarra/51-_DSC2536.jpg",
      title: "07 · La Placa del Mástil",
      desc: "Cuatro tornillos como columna vertebral oculta: el abrazo discreto que sostiene todo el cuello cuando el cuerpo suena."
    },
    {
      src: "assets/series-guitarra/54-_DSC2671.jpg",
      title: "08 · Cuerdas y Trastes",
      desc: "Seis autopistas paralelas de acero cruzando pequeños escalones de plata, listas para correr en blanco y negro."
    },
    {
      src: "assets/series-guitarra/55-_DSC2672.jpg",
      title: "09 · El Selector de Pastillas",
      desc: "Una palanca diminuta para cambiar de carácter y de humor a mitad de la frase musical."
    }
  ];

  const FILM_GROUPS = {"simbiosis": [{"src": "assets/cortos/simbiosis/_c1.jpg", "title": "Simbiosis · Cuadro 01", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_e168.jpg", "title": "Simbiosis · Cuadro 02", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_f1705.jpg", "title": "Simbiosis · Cuadro 03", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_g171.jpg", "title": "Simbiosis · Cuadro 04", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_m3.jpg", "title": "Simbiosis · Cuadro 05", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_n1.jpg", "title": "Simbiosis · Cuadro 06", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_p1.jpg", "title": "Simbiosis · Cuadro 07", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_p6.jpg", "title": "Simbiosis · Cuadro 08", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_p7.jpg", "title": "Simbiosis · Cuadro 09", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_q5.jpg", "title": "Simbiosis · Cuadro 10", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_r1.jpg", "title": "Simbiosis · Cuadro 11", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_rev_a.jpg", "title": "Simbiosis · Cuadro 12", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_rev_a92b.jpg", "title": "Simbiosis · Cuadro 13", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_rev_b6.jpg", "title": "Simbiosis · Cuadro 14", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_rev_c0196_c.jpg", "title": "Simbiosis · Cuadro 15", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_rev_c0196_e.jpg", "title": "Simbiosis · Cuadro 16", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_rev_c0197_16.jpg", "title": "Simbiosis · Cuadro 17", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_rev_c0197_175.jpg", "title": "Simbiosis · Cuadro 18", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_rev_c0197_20.jpg", "title": "Simbiosis · Cuadro 19", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_rev_c0197_330.jpg", "title": "Simbiosis · Cuadro 20", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_rev_c0197_3575.jpg", "title": "Simbiosis · Cuadro 21", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_rev_dlg4.jpg", "title": "Simbiosis · Cuadro 22", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_rev_end_c198_21.jpg", "title": "Simbiosis · Cuadro 23", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_rev_end_c25_21.jpg", "title": "Simbiosis · Cuadro 24", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_rev_end_c30_16.jpg", "title": "Simbiosis · Cuadro 25", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_rev_end_c31_06.jpg", "title": "Simbiosis · Cuadro 26", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_rev_end_c31_11.jpg", "title": "Simbiosis · Cuadro 27", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_rev_end_c32_11.jpg", "title": "Simbiosis · Cuadro 28", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_rev_end_c34_21.jpg", "title": "Simbiosis · Cuadro 29", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_rev_end_c36_01.jpg", "title": "Simbiosis · Cuadro 30", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_rev_end_c36_16.jpg", "title": "Simbiosis · Cuadro 31", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_rev_f_c198_18.jpg", "title": "Simbiosis · Cuadro 32", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_rev_f_c30_29_5.jpg", "title": "Simbiosis · Cuadro 33", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_rev_f_c31_33.jpg", "title": "Simbiosis · Cuadro 34", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_rev_f_c32_18.jpg", "title": "Simbiosis · Cuadro 35", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_rev_f_c35_23.jpg", "title": "Simbiosis · Cuadro 36", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_rev_f_c36_5.jpg", "title": "Simbiosis · Cuadro 37", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_rev_f_c36_8.jpg", "title": "Simbiosis · Cuadro 38", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_rev_fin_6.jpg", "title": "Simbiosis · Cuadro 39", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_rev_l.jpg", "title": "Simbiosis · Cuadro 40", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_rev_op_2.jpg", "title": "Simbiosis · Cuadro 41", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_rev_s.jpg", "title": "Simbiosis · Cuadro 42", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_rev_scr_2.jpg", "title": "Simbiosis · Cuadro 43", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_rev_t3.jpg", "title": "Simbiosis · Cuadro 44", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/_rev_v3_083.jpg", "title": "Simbiosis · Cuadro 45", "desc": "Captura del cortometraje en blanco y negro."}, {"src": "assets/cortos/simbiosis/bts_monitor.jpg", "title": "Simbiosis · Cuadro 46", "desc": "Monitoreo en set durante el rodaje."}], "pastel": [{"src": "assets/cortos/el-pastel/bts_camara.jpg", "title": "El Pastel · Rig de cámara", "desc": "Armado de cámara Blackmagic y soportes."}, {"src": "assets/cortos/el-pastel/bts_lentes.jpg", "title": "El Pastel · Maleta de ópticas", "desc": "Selección de lentes para el rodaje."}, {"src": "assets/cortos/el-pastel/bts_monitor.jpg", "title": "El Pastel · Monitoreo en set", "desc": "Control de encuadre y exposición en pantalla."}, {"src": "assets/cortos/el-pastel/bts_pastel_cocina_01.jpg", "title": "El Pastel · Flujo en cocina", "desc": "Grabación y dirección de escena en cocina."}, {"src": "assets/cortos/el-pastel/bts_pastel_cocina_02.jpg", "title": "El Pastel · Flujo en cocina", "desc": "Grabación y dirección de escena en cocina."}, {"src": "assets/cortos/el-pastel/bts_pastel_cocina_03.jpg", "title": "El Pastel · Flujo en cocina", "desc": "Grabación y dirección de escena en cocina."}, {"src": "assets/cortos/el-pastel/bts_pastel_ensayo_01.jpg", "title": "El Pastel · Ensayo y dirección", "desc": "Trabajo de equipo y marcación con elenco."}, {"src": "assets/cortos/el-pastel/bts_pastel_ensayo_02.jpg", "title": "El Pastel · Ensayo y dirección", "desc": "Trabajo de equipo y marcación con elenco."}, {"src": "assets/cortos/el-pastel/bts_pastel_ensayo_03.jpg", "title": "El Pastel · Ensayo y dirección", "desc": "Trabajo de equipo y marcación con elenco."}, {"src": "assets/cortos/el-pastel/bts_pastel_set_01.jpg", "title": "El Pastel · Puesta en escena y claqueta", "desc": "Bloqueo, cámara y claqueta en locación."}, {"src": "assets/cortos/el-pastel/bts_pastel_set_02.jpg", "title": "El Pastel · Puesta en escena y claqueta", "desc": "Bloqueo, cámara y claqueta en locación."}, {"src": "assets/cortos/el-pastel/bts_pastel_set_03.jpg", "title": "El Pastel · Puesta en escena y claqueta", "desc": "Bloqueo, cámara y claqueta en locación."}, {"src": "assets/cortos/el-pastel/bts_ventana.jpg", "title": "El Pastel · Encuadre por ventana", "desc": "Plano exterior hacia interior."}, {"src": "assets/cortos/el-pastel/el_pastel_color_01.jpg", "title": "El Pastel · Fotograma 01 (Color base)", "desc": "Captura del corte rough cut con corrección rápida."}, {"src": "assets/cortos/el-pastel/el_pastel_color_02.jpg", "title": "El Pastel · Fotograma 02 (Color base)", "desc": "Captura del corte rough cut con corrección rápida."}, {"src": "assets/cortos/el-pastel/el_pastel_color_03.jpg", "title": "El Pastel · Fotograma 03 (Color base)", "desc": "Captura del corte rough cut con corrección rápida."}, {"src": "assets/cortos/el-pastel/el_pastel_color_04.jpg", "title": "El Pastel · Fotograma 04 (Color base)", "desc": "Captura del corte rough cut con corrección rápida."}, {"src": "assets/cortos/el-pastel/el_pastel_color_05.jpg", "title": "El Pastel · Fotograma 05 (Color base)", "desc": "Captura del corte rough cut con corrección rápida."}, {"src": "assets/cortos/el-pastel/el_pastel_color_06.jpg", "title": "El Pastel · Fotograma 06 (Color base)", "desc": "Captura del corte rough cut con corrección rápida."}, {"src": "assets/cortos/el-pastel/el_pastel_color_07.jpg", "title": "El Pastel · Fotograma 07 (Color base)", "desc": "Captura del corte rough cut con corrección rápida."}, {"src": "assets/cortos/el-pastel/el_pastel_color_08.jpg", "title": "El Pastel · Fotograma 08 (Color base)", "desc": "Captura del corte rough cut con corrección rápida."}, {"src": "assets/cortos/el-pastel/el_pastel_color_09.jpg", "title": "El Pastel · Fotograma 09 (Color base)", "desc": "Captura del corte rough cut con corrección rápida."}, {"src": "assets/cortos/el-pastel/el_pastel_color_10.jpg", "title": "El Pastel · Fotograma 10 (Color base)", "desc": "Captura del corte rough cut con corrección rápida."}, {"src": "assets/cortos/el-pastel/el_pastel_color_11.jpg", "title": "El Pastel · Fotograma 11 (Color base)", "desc": "Captura del corte rough cut con corrección rápida."}, {"src": "assets/cortos/el-pastel/el_pastel_color_12.jpg", "title": "El Pastel · Fotograma 12 (Color base)", "desc": "Captura del corte rough cut con corrección rápida."}], "amor": [{"src": "assets/cortos/el-amor/el_amor_01.jpg", "title": "El Amor · Fotograma 01", "desc": "Captura extraída del cortometraje nocturno."}, {"src": "assets/cortos/el-amor/el_amor_02.jpg", "title": "El Amor · Fotograma 02", "desc": "Captura extraída del cortometraje nocturno."}, {"src": "assets/cortos/el-amor/el_amor_03.jpg", "title": "El Amor · Fotograma 03", "desc": "Captura extraída del cortometraje nocturno."}, {"src": "assets/cortos/el-amor/el_amor_04.jpg", "title": "El Amor · Fotograma 04", "desc": "Captura extraída del cortometraje nocturno."}, {"src": "assets/cortos/el-amor/el_amor_05.jpg", "title": "El Amor · Fotograma 05", "desc": "Captura extraída del cortometraje nocturno."}, {"src": "assets/cortos/el-amor/el_amor_06.jpg", "title": "El Amor · Fotograma 06", "desc": "Captura extraída del cortometraje nocturno."}, {"src": "assets/cortos/el-amor/el_amor_07.jpg", "title": "El Amor · Fotograma 07", "desc": "Captura extraída del cortometraje nocturno."}, {"src": "assets/cortos/el-amor/el_amor_08.jpg", "title": "El Amor · Fotograma 08", "desc": "Captura extraída del cortometraje nocturno."}], "set": [{"src": "assets/cortos/set-iluminacion/arri_fresnel_01_01.jpg", "title": "Set · Prueba y encendido ARRI Fresnel", "desc": "Ajuste de haz y manipulación de luminaria."}, {"src": "assets/cortos/set-iluminacion/arri_fresnel_01_02.jpg", "title": "Set · Prueba y encendido ARRI Fresnel", "desc": "Ajuste de haz y manipulación de luminaria."}, {"src": "assets/cortos/set-iluminacion/arri_fresnel_01_03.jpg", "title": "Set · Prueba y encendido ARRI Fresnel", "desc": "Ajuste de haz y manipulación de luminaria."}, {"src": "assets/cortos/set-iluminacion/arri_fresnel_02_01.jpg", "title": "Set · Estuche y logística", "desc": "Preparación y guardado de equipo Fresnel."}, {"src": "assets/cortos/set-iluminacion/arri_fresnel_02_02.jpg", "title": "Set · Estuche y logística", "desc": "Preparación y guardado de equipo Fresnel."}, {"src": "assets/cortos/set-iluminacion/arri_fresnel_03_01.jpg", "title": "Set · Cableado y conexión", "desc": "Revisión eléctrica y cableado en piso."}, {"src": "assets/cortos/set-iluminacion/arri_fresnel_03_02.jpg", "title": "Set · Cableado y conexión", "desc": "Revisión eléctrica y cableado en piso."}, {"src": "assets/cortos/set-iluminacion/arri_fresnel_03_03.jpg", "title": "Set · Cableado y conexión", "desc": "Revisión eléctrica y cableado en piso."}, {"src": "assets/cortos/set-iluminacion/arri_fresnel_03_04.jpg", "title": "Set · Cableado y conexión", "desc": "Revisión eléctrica y cableado en piso."}, {"src": "assets/cortos/set-iluminacion/arri_fresnel_04_01.jpg", "title": "Set · Montaje y ubicación de luz", "desc": "Posicionamiento del Fresnel en locación."}, {"src": "assets/cortos/set-iluminacion/arri_fresnel_04_02.jpg", "title": "Set · Montaje y ubicación de luz", "desc": "Posicionamiento del Fresnel en locación."}, {"src": "assets/cortos/set-iluminacion/arri_fresnel_04_03.jpg", "title": "Set · Montaje y ubicación de luz", "desc": "Posicionamiento del Fresnel en locación."}, {"src": "assets/cortos/set-iluminacion/arri_fresnel_04_04.jpg", "title": "Set · Montaje y ubicación de luz", "desc": "Posicionamiento del Fresnel en locación."}, {"src": "assets/cortos/set-iluminacion/arri_fresnel_04_05.jpg", "title": "Set · Montaje y ubicación de luz", "desc": "Posicionamiento del Fresnel en locación."}, {"src": "assets/cortos/set-iluminacion/arri_fresnel_04_06.jpg", "title": "Set · Montaje y ubicación de luz", "desc": "Posicionamiento del Fresnel en locación."}, {"src": "assets/cortos/set-iluminacion/arri_fresnel_05_01.jpg", "title": "Set · Ajuste de yugo y desmontaje", "desc": "Trabajo técnico de eléctricos en set."}, {"src": "assets/cortos/set-iluminacion/arri_fresnel_05_02.jpg", "title": "Set · Ajuste de yugo y desmontaje", "desc": "Trabajo técnico de eléctricos en set."}, {"src": "assets/cortos/set-iluminacion/arri_fresnel_05_03.jpg", "title": "Set · Ajuste de yugo y desmontaje", "desc": "Trabajo técnico de eléctricos en set."}, {"src": "assets/cortos/set-iluminacion/arri_fresnel_05_04.jpg", "title": "Set · Ajuste de yugo y desmontaje", "desc": "Trabajo técnico de eléctricos en set."}, {"src": "assets/cortos/set-iluminacion/bts_tv_monitoreo.jpg", "title": "Set · Monitoreo en pantalla", "desc": "Control de señal y falso color en monitor."}]};

  const BASE_GALLERY = [{"cat": "museo", "serie": "Museo & Oro", "src": "assets/series-museo/10-_DSC0516.jpg", "title": "Mecanismo antiguo en turquesa", "wide": false}, {"cat": "museo", "serie": "Museo & Oro", "src": "assets/series-museo/23-_DSC1141.jpg", "title": "Vasija y frutos sobre piedra", "wide": false}, {"cat": "museo", "serie": "Museo & Oro", "src": "assets/series-museo/27-_DSC1332.jpg", "title": "Relieve escultórico", "wide": false}, {"cat": "museo", "serie": "Museo & Oro", "src": "assets/series-museo/3-_DSC0229.jpg", "title": "Espejo antiguo", "wide": false}, {"cat": "museo", "serie": "Museo & Oro", "src": "assets/series-museo/31-_DSC1978.jpg", "title": "Escultura turquesa", "wide": false}, {"cat": "museo", "serie": "Museo & Oro", "src": "assets/series-museo/33-_DSC2172.jpg", "title": "Figura colgante", "wide": false}, {"cat": "museo", "serie": "Museo & Oro", "src": "assets/series-museo/35-_DSC2211.jpg", "title": "Tetera metálica B&N", "wide": true}, {"cat": "museo", "serie": "Museo & Oro", "src": "assets/series-museo/37-_DSC2298.jpg", "title": "Vitrina y tejido", "wide": false}, {"cat": "museo", "serie": "Museo & Oro", "src": "assets/series-museo/38-_DSC2346.jpg", "title": "Deidad dorada", "wide": false}, {"cat": "museo", "serie": "Museo & Oro", "src": "assets/series-museo/39-_DSC2394.jpg", "title": "Objeto ceremonial B&N", "wide": false}, {"cat": "museo", "serie": "Museo & Oro", "src": "assets/series-museo/4-IMG_20250725_112356750_MFNR.jpg", "title": "Retratos de archivo enmarcados", "wide": true}, {"cat": "museo", "serie": "Museo & Oro", "src": "assets/series-museo/40-_DSC2399.jpg", "title": "Pieza ceremonial alada", "wide": false}, {"cat": "museo", "serie": "Museo & Oro", "src": "assets/series-museo/41-_DSC2402.jpg", "title": "Poporo dorado", "wide": false}, {"cat": "museo", "serie": "Museo & Oro", "src": "assets/series-museo/42-_DSC2417.jpg", "title": "Máscara dorada", "wide": true}, {"cat": "museo", "serie": "Museo & Oro", "src": "assets/series-museo/43-_DSC2445.jpg", "title": "Rostro en penumbra", "wide": false}, {"cat": "museo", "serie": "Museo & Oro", "src": "assets/series-museo/5-IMG_20250725_113009108_MFNR.jpg", "title": "Retrato familiar de época", "wide": true}, {"cat": "calle", "serie": "Calle & Arquitectura", "src": "assets/series-calle/1-_DSC0178.jpg", "title": "Torre y nubes B&N", "wide": false}, {"cat": "calle", "serie": "Calle & Arquitectura", "src": "assets/series-calle/11-_DSC0517.jpg", "title": "Antena contra cielo turquesa", "wide": false}, {"cat": "calle", "serie": "Calle & Arquitectura", "src": "assets/series-calle/12-_DSC0526.jpg", "title": "Cables y farola", "wide": false}, {"cat": "calle", "serie": "Calle & Arquitectura", "src": "assets/series-calle/13-_DSC0548.jpg", "title": "Hibisco rojo en negro", "wide": false}, {"cat": "calle", "serie": "Calle & Arquitectura", "src": "assets/series-calle/14-_DSC0562.jpg", "title": "Poste eléctrico azul", "wide": false}, {"cat": "calle", "serie": "Calle & Arquitectura", "src": "assets/series-calle/15-_DSC0654.jpg", "title": "Origami en rojo", "wide": true}, {"cat": "calle", "serie": "Calle & Arquitectura", "src": "assets/series-calle/16-_DSC0759.jpg", "title": "Manos y bombilla", "wide": true}, {"cat": "calle", "serie": "Calle & Arquitectura", "src": "assets/series-calle/17-_DSC0822.jpg", "title": "Reflejo en retrovisor", "wide": true}, {"cat": "calle", "serie": "Calle & Arquitectura", "src": "assets/series-calle/18-_DSC0887.jpg", "title": "Calle empedrada", "wide": false}, {"cat": "calle", "serie": "Calle & Arquitectura", "src": "assets/series-calle/19-_DSC0983.jpg", "title": "Corredor comercial", "wide": true}, {"cat": "calle", "serie": "Calle & Arquitectura", "src": "assets/series-calle/2-_DSC0197.jpg", "title": "Flor en claroscuro", "wide": false}, {"cat": "calle", "serie": "Calle & Arquitectura", "src": "assets/series-calle/20-_DSC0998.jpg", "title": "Uniformes en plaza B&N", "wide": true}, {"cat": "calle", "serie": "Calle & Arquitectura", "src": "assets/series-calle/21-_DSC1056.jpg", "title": "Callejón colonial", "wide": false}, {"cat": "calle", "serie": "Calle & Arquitectura", "src": "assets/series-calle/22-_DSC1123.jpg", "title": "Luces verdes en interior", "wide": false}, {"cat": "calle", "serie": "Calle & Arquitectura", "src": "assets/series-calle/24-_DSC1222.jpg", "title": "Patio de museo", "wide": false}, {"cat": "calle", "serie": "Calle & Arquitectura", "src": "assets/series-calle/25-_DSC1307.jpg", "title": "Escalera clásica B&N", "wide": false}, {"cat": "calle", "serie": "Calle & Arquitectura", "src": "assets/series-calle/26-_DSC1318.jpg", "title": "Escalera en obra", "wide": false}, {"cat": "calle", "serie": "Calle & Arquitectura", "src": "assets/series-calle/28-_DSC1416.jpg", "title": "Nube atada", "wide": false}, {"cat": "calle", "serie": "Calle & Arquitectura", "src": "assets/series-calle/29-_DSC1441.jpg", "title": "Oficio callejero B&N", "wide": false}, {"cat": "calle", "serie": "Calle & Arquitectura", "src": "assets/series-calle/30-_DSC1535.jpg", "title": "Portón antiguo y reja", "wide": false}, {"cat": "calle", "serie": "Calle & Arquitectura", "src": "assets/series-calle/32-_DSC1993.jpg", "title": "Corredor de arcos", "wide": true}, {"cat": "calle", "serie": "Calle & Arquitectura", "src": "assets/series-calle/34-_DSC2184.jpg", "title": "Ventana horizontal B&N", "wide": false}, {"cat": "calle", "serie": "Calle & Arquitectura", "src": "assets/series-calle/36-_DSC2225.jpg", "title": "Fachada entre árboles", "wide": false}, {"cat": "calle", "serie": "Calle & Arquitectura", "src": "assets/series-calle/44-_DSC2480.jpg", "title": "Mano y persiana", "wide": false}, {"cat": "calle", "serie": "Calle & Arquitectura", "src": "assets/series-calle/52-_DSC2606.jpg", "title": "Larga exposición humana", "wide": true}, {"cat": "calle", "serie": "Calle & Arquitectura", "src": "assets/series-calle/53-_DSC2663.jpg", "title": "Puente nocturno", "wide": true}, {"cat": "calle", "serie": "Calle & Arquitectura", "src": "assets/series-calle/6-IMG_20250725_113916346_MFNR.jpg", "title": "Biblioteca en sombra", "wide": false}, {"cat": "calle", "serie": "Calle & Arquitectura", "src": "assets/series-calle/7-_DSC0290.jpg", "title": "Flor seca en luz cálida", "wide": false}, {"cat": "calle", "serie": "Calle & Arquitectura", "src": "assets/series-calle/8-_DSC0311.jpg", "title": "Flor violeta en penumbra", "wide": false}, {"cat": "calle", "serie": "Calle & Arquitectura", "src": "assets/series-calle/9-_DSC0455.jpg", "title": "Huella urbana en escalón", "wide": false}, {"cat": "calle", "serie": "Calle & Arquitectura", "src": "assets/series-calle/IMG_20260403_174213233_MFNR.jpg", "title": "Espiral arquitectónica", "wide": false}, {"cat": "calle", "serie": "Calle & Arquitectura", "src": "assets/series-calle/IMG_20260407_181544992_MFNR.jpg", "title": "Horizonte crepuscular", "wide": false}, {"cat": "calle", "serie": "Calle & Arquitectura", "src": "assets/series-calle/IMG_20260828_153432873_MFNR.jpg", "title": "Torres urbanas", "wide": false}, {"cat": "calle", "serie": "Calle & Arquitectura", "src": "assets/series-calle/_DSC2232.jpg", "title": "Hojas de contacto", "wide": true}, {"cat": "calle", "serie": "Calle & Arquitectura", "src": "assets/series-calle/_DSC2635.jpg", "title": "Interior de bus nocturno", "wide": false}, {"cat": "calle", "serie": "Calle & Arquitectura", "src": "assets/series-calle/_DSC3269.jpg", "title": "Diálogo en mesa", "wide": true}, {"cat": "calle", "serie": "Calle & Arquitectura", "src": "assets/series-calle/_DSC3347.jpg", "title": "Bloques en ladrillo", "wide": true}, {"cat": "estudio", "serie": "Estudio 24 Oct · Geles Cromáticos", "src": "assets/series-estudio-oct24/estudio_oct24_01.jpg", "title": "Retrato de Estudio #01", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Geles Cromáticos", "src": "assets/series-estudio-oct24/estudio_oct24_02.jpg", "title": "Retrato de Estudio #02", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Geles Cromáticos", "src": "assets/series-estudio-oct24/estudio_oct24_03.jpg", "title": "Retrato de Estudio #03", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Geles Cromáticos", "src": "assets/series-estudio-oct24/estudio_oct24_04.jpg", "title": "Retrato de Estudio #04", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Geles Cromáticos", "src": "assets/series-estudio-oct24/estudio_oct24_05.jpg", "title": "Retrato de Estudio #05", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Geles Cromáticos", "src": "assets/series-estudio-oct24/estudio_oct24_06.jpg", "title": "Retrato de Estudio #06", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Geles Cromáticos", "src": "assets/series-estudio-oct24/estudio_oct24_07.jpg", "title": "Retrato de Estudio #07", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Geles Cromáticos", "src": "assets/series-estudio-oct24/estudio_oct24_08.jpg", "title": "Retrato de Estudio #08", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Geles Cromáticos", "src": "assets/series-estudio-oct24/estudio_oct24_09.jpg", "title": "Retrato de Estudio #09", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Geles Cromáticos", "src": "assets/series-estudio-oct24/estudio_oct24_10.jpg", "title": "Retrato de Estudio #10", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Geles Cromáticos", "src": "assets/series-estudio-oct24/estudio_oct24_11.jpg", "title": "Retrato de Estudio #11", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Geles Cromáticos", "src": "assets/series-estudio-oct24/estudio_oct24_12.jpg", "title": "Retrato de Estudio #12", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Geles Cromáticos", "src": "assets/series-estudio-oct24/estudio_oct24_13.jpg", "title": "Retrato de Estudio #13", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Geles Cromáticos", "src": "assets/series-estudio-oct24/estudio_oct24_14.jpg", "title": "Retrato de Estudio #14", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Geles Cromáticos", "src": "assets/series-estudio-oct24/estudio_oct24_15.jpg", "title": "Retrato de Estudio #15", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Geles Cromáticos", "src": "assets/series-estudio-oct24/estudio_oct24_16.jpg", "title": "Retrato de Estudio #16", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Geles Cromáticos", "src": "assets/series-estudio-oct24/estudio_oct24_17.jpg", "title": "Retrato de Estudio #17", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Geles Cromáticos", "src": "assets/series-estudio-oct24/estudio_oct24_18.jpg", "title": "Retrato de Estudio #18", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Geles Cromáticos", "src": "assets/series-estudio-oct24/estudio_oct24_19.jpg", "title": "Retrato de Estudio #19", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Geles Cromáticos", "src": "assets/series-estudio-oct24/estudio_oct24_20.jpg", "title": "Retrato de Estudio #20", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Geles Cromáticos", "src": "assets/series-estudio-oct24/estudio_oct24_21.jpg", "title": "Retrato de Estudio #21", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Geles Cromáticos", "src": "assets/series-estudio-oct24/estudio_oct24_22.jpg", "title": "Retrato de Estudio #22", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_23.jpg", "title": "Retrato de Estudio #23", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_24.jpg", "title": "Retrato de Estudio #24", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_25.jpg", "title": "Retrato de Estudio #25", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_26.jpg", "title": "Retrato de Estudio #26", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_27.jpg", "title": "Retrato de Estudio #27", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_28.jpg", "title": "Retrato de Estudio #28", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_29.jpg", "title": "Retrato de Estudio #29", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_30.jpg", "title": "Retrato de Estudio #30", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_31.jpg", "title": "Retrato de Estudio #31", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_32.jpg", "title": "Retrato de Estudio #32", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_33.jpg", "title": "Retrato de Estudio #33", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_34.jpg", "title": "Retrato de Estudio #34", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_35.jpg", "title": "Retrato de Estudio #35", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_36.jpg", "title": "Retrato de Estudio #36", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_37.jpg", "title": "Retrato de Estudio #37", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_38.jpg", "title": "Retrato de Estudio #38", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_39.jpg", "title": "Retrato de Estudio #39", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_40.jpg", "title": "Retrato de Estudio #40", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_41.jpg", "title": "Retrato de Estudio #41", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_42.jpg", "title": "Retrato de Estudio #42", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_43.jpg", "title": "Retrato de Estudio #43", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_44.jpg", "title": "Retrato de Estudio #44", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_45.jpg", "title": "Retrato de Estudio #45", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_46.jpg", "title": "Retrato de Estudio #46", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_47.jpg", "title": "Retrato de Estudio #47", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_48.jpg", "title": "Retrato de Estudio #48", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_49.jpg", "title": "Retrato de Estudio #49", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_50.jpg", "title": "Retrato de Estudio #50", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_51.jpg", "title": "Retrato de Estudio #51", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_52.jpg", "title": "Retrato de Estudio #52", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_53.jpg", "title": "Retrato de Estudio #53", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_54.jpg", "title": "Retrato de Estudio #54", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_55.jpg", "title": "Retrato de Estudio #55", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_56.jpg", "title": "Retrato de Estudio #56", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_57.jpg", "title": "Retrato de Estudio #57", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_58.jpg", "title": "Retrato de Estudio #58", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_59.jpg", "title": "Retrato de Estudio #59", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_60.jpg", "title": "Retrato de Estudio #60", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_61.jpg", "title": "Retrato de Estudio #61", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_62.jpg", "title": "Retrato de Estudio #62", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_63.jpg", "title": "Retrato de Estudio #63", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_64.jpg", "title": "Retrato de Estudio #64", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_65.jpg", "title": "Retrato de Estudio #65", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_66.jpg", "title": "Retrato de Estudio #66", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_67.jpg", "title": "Retrato de Estudio #67", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_68.jpg", "title": "Retrato de Estudio #68", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_69.jpg", "title": "Retrato de Estudio #69", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_70.jpg", "title": "Retrato de Estudio #70", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Retrato Editorial", "src": "assets/series-estudio-oct24/estudio_oct24_71.jpg", "title": "Retrato de Estudio #71", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Color & Luz", "src": "assets/series-estudio-oct24/estudio_oct24_72.jpg", "title": "Retrato de Estudio #72", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Color & Luz", "src": "assets/series-estudio-oct24/estudio_oct24_73.jpg", "title": "Retrato de Estudio #73", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Color & Luz", "src": "assets/series-estudio-oct24/estudio_oct24_74.jpg", "title": "Retrato de Estudio #74", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Color & Luz", "src": "assets/series-estudio-oct24/estudio_oct24_75.jpg", "title": "Retrato de Estudio #75", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Color & Luz", "src": "assets/series-estudio-oct24/estudio_oct24_76.jpg", "title": "Retrato de Estudio #76", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Color & Luz", "src": "assets/series-estudio-oct24/estudio_oct24_77.jpg", "title": "Retrato de Estudio #77", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Color & Luz", "src": "assets/series-estudio-oct24/estudio_oct24_78.jpg", "title": "Retrato de Estudio #78", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Color & Luz", "src": "assets/series-estudio-oct24/estudio_oct24_79.jpg", "title": "Retrato de Estudio #79", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Color & Luz", "src": "assets/series-estudio-oct24/estudio_oct24_80.jpg", "title": "Retrato de Estudio #80", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Color & Luz", "src": "assets/series-estudio-oct24/estudio_oct24_81.jpg", "title": "Retrato de Estudio #81", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Color & Luz", "src": "assets/series-estudio-oct24/estudio_oct24_82.jpg", "title": "Retrato de Estudio #82", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Color & Luz", "src": "assets/series-estudio-oct24/estudio_oct24_83.jpg", "title": "Retrato de Estudio #83", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Color & Luz", "src": "assets/series-estudio-oct24/estudio_oct24_84.jpg", "title": "Retrato de Estudio #84", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Color & Luz", "src": "assets/series-estudio-oct24/estudio_oct24_85.jpg", "title": "Retrato de Estudio #85", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Color & Luz", "src": "assets/series-estudio-oct24/estudio_oct24_86.jpg", "title": "Retrato de Estudio #86", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Color & Luz", "src": "assets/series-estudio-oct24/estudio_oct24_87.jpg", "title": "Retrato de Estudio #87", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Color & Luz", "src": "assets/series-estudio-oct24/estudio_oct24_88.jpg", "title": "Retrato de Estudio #88", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Color & Luz", "src": "assets/series-estudio-oct24/estudio_oct24_89.jpg", "title": "Retrato de Estudio #89", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Color & Luz", "src": "assets/series-estudio-oct24/estudio_oct24_90.jpg", "title": "Retrato de Estudio #90", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Ojo de Pez", "src": "assets/series-estudio-oct24/estudio_oct24_91.jpg", "title": "Retrato de Estudio #91", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Ojo de Pez", "src": "assets/series-estudio-oct24/estudio_oct24_92.jpg", "title": "Retrato de Estudio #92", "wide": false}, {"cat": "estudio", "serie": "Estudio 24 Oct · Ojo de Pez", "src": "assets/series-estudio-oct24/estudio_oct24_93.jpg", "title": "Retrato de Estudio #93", "wide": false}];
  const GALLERY_ITEMS = [
    ...BASE_GALLERY,
    ...BARRIO_SERIES.map((b) => ({ cat: "barrio", serie: "El Alma del Barrio", src: b.src, title: b.title, desc: b.desc, wide: true })),
    ...GUITAR_PARTS.map((g) => ({ cat: "guitarra", serie: "Anatomía Lúdica de una Guitarra", src: g.src, title: g.title, desc: g.desc }))
  ];

  /* 1. PRELOADER */
  const preloader = document.getElementById("preloader");
  const titleEl = document.getElementById("preloaderTitle");
  if (preloader && titleEl) {
    if (sessionStorage.getItem("csIntroPlayed") === "true" || window.location.hash) {
      preloader.classList.add("is-hidden");
    } else {
      const txt = titleEl.textContent.trim();
      titleEl.innerHTML = "";
      [...txt].forEach((ch, idx) => {
        const s = document.createElement("span");
        s.className = "preloader__char";
        if (ch === " ") { s.classList.add("is-space"); s.innerHTML = "&nbsp;"; }
        else { s.textContent = ch; if (idx === 0 || txt[idx - 1] === " ") s.classList.add("is-keep"); }
        titleEl.appendChild(s);
      });
      setTimeout(() => preloader.classList.add("is-subtitle-in"), 160);
      setTimeout(() => preloader.classList.add("is-contracting"), 580);
      setTimeout(() => {
        preloader.classList.add("is-hidden");
        sessionStorage.setItem("csIntroPlayed", "true");
      }, 1350);
    }
  }

  /* 2. ANCLA #5 */
  if (/^#[1-5]$/.test(window.location.hash)) {
    const target = document.getElementById("sec-" + window.location.hash.slice(1));
    if (target) requestAnimationFrame(() => window.scrollTo({ top: target.offsetTop, behavior: "instant" }));
  }

  /* 3. MENÚ MÓVIL */
  const menuToggle = document.getElementById("menuToggle");
  const menuOverlay = document.getElementById("menuOverlay");
  const toggleMenu = (forceClose) => {
    const open = forceClose ? false : !menuOverlay.classList.contains("is-open");
    menuOverlay.classList.toggle("is-open", open);
    menuToggle.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuOverlay.setAttribute("aria-hidden", String(!open));
  };
  menuToggle?.addEventListener("click", () => toggleMenu());
  menuOverlay?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => toggleMenu(true)));

  /* 4. RENDER SERIE GUITARRA LÚDICA */
  const guitarGrid = document.getElementById("guitarGrid");
  GUITAR_PARTS.forEach((part, idx) => {
    const fig = document.createElement("figure");
    fig.className = "guitar-card";
    fig.innerHTML = `
      <div class="guitar-card__media"><img src="${part.src}" alt="${part.title}" loading="lazy"></div>
      <p class="guitar-card__num">Pieza ${String(idx + 1).padStart(2, "0")} / 09</p>
      <h3 class="guitar-card__title">${part.title.replace(/^\d+\s*·\s*/, "")}</h3>
      <p class="guitar-card__text">${part.desc}</p>
    `;
    fig.addEventListener("click", () => openLightboxList(GUITAR_PARTS, idx));
    guitarGrid.appendChild(fig);
  });

  /* 4B. RENDER SERIE BARRIO & OFICIOS */
  const barrioGrid = document.getElementById("barrioGrid");
  BARRIO_SERIES.forEach((b, idx) => {
    const fig = document.createElement("figure");
    fig.className = "barrio-card" + (idx === 0 ? " is-lead" : "");
    fig.innerHTML = `
      <img src="${b.src}" alt="${b.title}" loading="lazy">
      <figcaption class="barrio-card__cap"><span>${b.title}</span><span>${b.desc}</span></figcaption>
    `;
    fig.addEventListener("click", () => openLightboxList(BARRIO_SERIES, idx));
    barrioGrid.appendChild(fig);
  });

  /* 4C. RENDER ILUMINACIÓN & FLASH */
  const TECH_LIGHTS = [
    {
      src: "assets/tecnica/godox_led.jpg",
      tag: "Luz Continua · LED",
      title: "Luces LED (Godox & Paneles)",
      desc: "Iluminación continua LED bicolor y COB para entrevistas, estudio, moldeado suave y rodajes ágiles en locación."
    },
    {
      src: "assets/tecnica/luz_xenon.jpg",
      tag: "Arco Corto · Xenón",
      title: "Lámparas Xenón",
      desc: "Fuentes Xenón de haz concentrado y alto alcance para haces duros, recortes teatrales y escenas nocturnas."
    },
    {
      src: "assets/tecnica/arri_hmi.jpg",
      tag: "Daylight 5600 K · HMI",
      title: "Luminarias HMI (ARRI)",
      desc: "Unidades HMI de alta potencia balanceadas a luz día para exteriores, rellenos frente al sol y contraste arquitectónico."
    },
    {
      src: "assets/tecnica/arri_tungsteno.jpg",
      tag: "3200 K · Tungsteno",
      title: "ARRI Fresnel Tungsteno",
      desc: "Cabezales Fresnel cálidos con control de haz por viseras, difusión, banderas y geles correctores en set."
    },
    {
      src: "assets/tecnica/flash_godox.jpg",
      tag: "Estrobo Portátil · Godox",
      title: "Flash Godox AD200 Pro",
      desc: "Estrobo portátil de alta potencia con sincronización de alta velocidad (HSS) y disparo inalámbrico para retrato."
    },
    {
      src: "assets/tecnica/flash_godox_2.jpg",
      tag: "Speedlight TTL · Godox",
      title: "Flashes en Zapata Godox",
      desc: "Flashes TTL/manual con control multicanal por radio y modificadores ligeros para cobertura de eventos y fotografía fija."
    }
  ];
  const techGrid = document.getElementById("techGrid");
  TECH_LIGHTS.forEach((item, idx) => {
    const card = document.createElement("article");
    card.className = "tech-card";
    card.innerHTML = `
      <div class="tech-card__media"><img src="${item.src}" alt="${item.title}"></div>
      <p class="tech-card__tag">${item.tag}</p>
      <h3 class="tech-card__title">${item.title}</h3>
      <p class="tech-card__text">${item.desc}</p>
    `;
    card.addEventListener("click", () => openLightboxList(TECH_LIGHTS, idx));
    techGrid.appendChild(card);
  });

  /* 5. RENDER GALERÍA ASIMÉTRICA CON SPACERS */
  const galleryEl = document.getElementById("editorialGallery");
  const spacerIndices = new Set([2, 6, 11, 16, 22, 28, 35, 42, 50, 59, 68, 78, 89, 100, 112, 124, 136, 148]);
  const figureEls = [];
  GALLERY_ITEMS.forEach((item, idx) => {
    if (spacerIndices.has(idx)) {
      const sp = document.createElement("div");
      sp.className = "gallery-spacer";
      sp.setAttribute("aria-hidden", "true");
      galleryEl.appendChild(sp);
    }
    const fig = document.createElement("figure");
    fig.className = "gallery-figure" + (item.wide ? " is-wide" : "");
    fig.dataset.cat = item.cat;
    fig.innerHTML = `
      <img src="${item.src}" alt="${item.title}" loading="lazy">
      <figcaption class="gallery-figure__cap"><span>${item.title}</span><span>${item.serie}</span></figcaption>
    `;
    fig.addEventListener("click", () => {
      const activeCat = document.querySelector(".filter-pill.is-active")?.dataset.filter || "all";
      const visible = GALLERY_ITEMS.filter((g) => activeCat === "all" || g.cat === activeCat);
      const vIdx = visible.indexOf(item);
      openLightboxList(visible.map((g) => ({ src: g.src, title: g.title, desc: g.desc || g.serie })), Math.max(0, vIdx));
    });
    galleryEl.appendChild(fig);
    figureEls.push(fig);
  });

  /* 6. OBSERVADORES */
  const sections = document.querySelectorAll(".story-slide, #cortos, #guitarra, #galeria, #barrio, #tecnica, #contacto");
  const bubbles = document.querySelectorAll(".nav-bubble");
  const secObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("is-visible");
        const id = e.target.id;
        bubbles.forEach((b) => b.classList.toggle("is-active", b.dataset.target === id));
      }
    });
  }, { rootMargin: "-45% 0px -45% 0px", threshold: 0 });
  sections.forEach((s) => secObs.observe(s));

  const galObs = new IntersectionObserver((entries) => {
    let d = 0;
    entries.forEach((e) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add("is-revealed"), d);
        d += 40;
        galObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.05, rootMargin: "0px 0px 100px 0px" });
  figureEls.forEach((f) => galObs.observe(f));

  /* 7. FILTROS */
  const pills = document.querySelectorAll(".filter-pill");
  const spacers = document.querySelectorAll(".gallery-spacer");
  const applyFilter = (cat) => {
    pills.forEach((p) => p.classList.toggle("is-active", p.dataset.filter === cat));
    spacers.forEach((sp) => { sp.style.display = cat === "all" ? "" : "none"; });
    figureEls.forEach((f) => {
      const show = cat === "all" || f.dataset.cat === cat;
      f.classList.toggle("is-hidden", !show);
      if (show) f.classList.add("is-revealed");
    });
  };
  pills.forEach((p) => p.addEventListener("click", () => applyFilter(p.dataset.filter)));
  document.querySelectorAll("[data-jump-filter]").forEach((btn) => {
    btn.addEventListener("click", () => applyFilter(btn.dataset.jumpFilter));
  });

  /* 8. LIGHTBOX UNIVERSAL */
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightboxImg");
  const lbTitle = document.getElementById("lightboxTitle");
  const lbDesc = document.getElementById("lightboxDesc");
  const lbCounter = document.getElementById("lightboxCounter");
  let currentList = [];
  let currentIndex = 0;
  let wheelLock = false;

  const renderLightbox = (idx) => {
    if (!currentList.length) return;
    currentIndex = ((idx % currentList.length) + currentList.length) % currentList.length;
    const it = currentList[currentIndex];
    lbImg.style.opacity = "0.2";
    setTimeout(() => {
      lbImg.src = it.src;
      lbImg.alt = it.title || "";
      lbTitle.textContent = it.title || "";
      lbDesc.textContent = it.desc || "";
      lbCounter.textContent = `${currentIndex + 1} / ${currentList.length}`;
      lbImg.style.opacity = "1";
    }, 90);
  };

  const openLightboxList = (list, idx) => {
    currentList = list;
    renderLightbox(idx);
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  document.querySelectorAll("[data-lb-group]").forEach((el) => {
    el.addEventListener("click", () => {
      const grp = FILM_GROUPS[el.dataset.lbGroup] || [];
      const imgEl = el.querySelector("img");
      let idx = parseInt(el.dataset.lbIdx || "0", 10);
      if (imgEl) {
        const found = grp.findIndex((item) => item.src === imgEl.getAttribute("src"));
        if (found >= 0) idx = found;
      }
      openLightboxList(grp, idx);
    });
  });

  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  document.getElementById("lightboxPrev").addEventListener("click", () => renderLightbox(currentIndex - 1));
  document.getElementById("lightboxNext").addEventListener("click", () => renderLightbox(currentIndex + 1));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
    else if (e.target === lbImg) renderLightbox(currentIndex + 1);
  });
  lightbox.addEventListener("wheel", (e) => {
    if (!lightbox.classList.contains("is-open")) return;
    e.preventDefault();
    if (wheelLock) return;
    wheelLock = true;
    renderLightbox(currentIndex + (e.deltaY > 0 ? 1 : -1));
    setTimeout(() => { wheelLock = false; }, 260);
  }, { passive: false });
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowRight" || e.key === "ArrowDown") renderLightbox(currentIndex + 1);
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") renderLightbox(currentIndex - 1);
  });

  /* 8B. REPRODUCTOR MODAL DE VIDEO LOCAL */
  const videoModal = document.getElementById("videoModal");
  const videoModalClose = document.getElementById("videoModalClose");
  const videoFrame = document.getElementById("videoFrame");
  const localVideo = document.getElementById("localVideoPlayer");

  const closeVideoModal = () => {
    if (!videoModal) return;
    videoModal.classList.remove("is-open");
    videoModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (localVideo) {
      localVideo.pause();
      localVideo.removeAttribute("src");
      localVideo.load();
      localVideo.style.display = "none";
    }
    if (videoFrame) {
      videoFrame.src = "";
      videoFrame.style.display = "none";
    }
  };

  document.querySelectorAll("[data-video-src]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const src = btn.dataset.videoSrc;
      const poster = btn.dataset.videoPoster || "";
      if (!videoModal || !localVideo || !src) return;
      if (videoFrame) {
        videoFrame.src = "";
        videoFrame.style.display = "none";
      }
      localVideo.poster = poster;
      localVideo.src = src;
      localVideo.style.display = "block";
      videoModal.classList.add("is-open");
      videoModal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      localVideo.play().catch(() => {});
    });
  });

  videoModalClose?.addEventListener("click", closeVideoModal);
  videoModal?.addEventListener("click", (e) => {
    if (e.target === videoModal) closeVideoModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && videoModal?.classList.contains("is-open")) closeVideoModal();
  });

  /* 9. FORMULARIO */
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const honey = document.getElementById("f-honey")?.value.trim() || "";
    const name = document.getElementById("f-name").value.trim();
    const email = document.getElementById("f-email").value.trim();
    const message = document.getElementById("f-msg").value.trim();
    const submitBtn = form.querySelector(".contact-form__submit");
    const targetEmail = ["dragondeskjet", "gmail.com"].join("@");

    if (honey) {
      status.textContent = `¡Gracias, ${name || "visitante"}! Tu mensaje fue recibido.`;
      form.reset();
      return;
    }

    if (submitBtn) submitBtn.disabled = true;
    status.textContent = "Enviando consulta...";

    try {
      const resp = await fetch(`https://formsubmit.co/ajax/${targetEmail}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
          _honey: "",
          _subject: `Portafolio Camilo Solano — Consulta de ${name}`,
          _replyto: email,
          _captcha: "false",
          _template: "table"
        })
      });
      const data = await resp.json().catch(() => ({}));
      if (resp.ok && (data.success === true || data.success === "true")) {
        status.textContent = `¡Gracias, ${name}! Tu mensaje se envió a ${targetEmail}.`;
        form.reset();
      } else if (resp.ok && typeof data.message === "string" && data.message.toLowerCase().includes("activat")) {
        status.textContent = `¡Gracias, ${name}! Revisa ${targetEmail} para confirmar la activación del formulario (solo la primera vez).`;
        form.reset();
      } else {
        throw new Error(data.message || "Error al enviar");
      }
    } catch (_err) {
      const subject = encodeURIComponent(`Consulta de portafolio — ${name}`);
      const body = encodeURIComponent(`Nombre: ${name}\nCorreo: ${email}\n\n${message}`);
      window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
      status.textContent = `Abriendo tu app de correo para enviar a ${targetEmail}.`;
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
})();
