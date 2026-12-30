# Gael Ordaz — Portfolio

Portafolio estático para GitHub Pages con un bosque original en pixel art. Inglés por defecto, con selector de español, inglés y alemán. La selección se guarda en el navegador.

## Explorar el bosque

- **Cabaña:** sobre mí, formación y mochila de herramientas.
- **Laboratorio:** proyectos con enlaces a los repositorios.
- **Estación:** recorrido Monterrey–Ilmenau–Bühl y experiencia profesional.
- **Buzón:** contacto.

Selecciona un letrero para que el personaje camine hasta el lugar y lo abra. También puedes enfocar el mapa y caminar con las flechas o WASD; pulsa Enter cerca de un destino para entrar. Cierra las ventanas con Escape o con el botón de volver. En celular, toca los letreros.

La navegación superior abre directamente cada sección. «View full portfolio» muestra la vista completa debajo del mapa. Los cuatro lugares son accesibles con Tab. Se respeta la preferencia de movimiento reducido: las secciones se abren sin animar ni teletransportar el personaje. El contenido básico sigue disponible sin JavaScript.

El movimiento manual y las rutas automáticas comparten un mapa de colisiones que incluye el tamaño completo del personaje. Los árboles, edificios, estanque, tren y objetos sólidos bloquean el paso; el césped, los caminos y las vías son transitables. Las rutas se calculan evitando obstáculos y el desplazamiento se comprueba de forma continua para impedir cruces en diagonal o saltos entre fotogramas. Enter abre un lugar únicamente desde una posición cercana con acceso despejado.

## Vista previa

Abre `index.html` en tu navegador. También puedes servir la carpeta:

```powershell
python -m http.server 8000
```

Después abre http://localhost:8000.

## Publicación en GitHub Pages

1. Crea un repositorio público llamado `gael040.github.io` en la cuenta `Gael040`.
2. Sube **el contenido de esta carpeta**, incluyendo `assets` y `.nojekyll`, a la raíz de la rama `main`. `index.html` debe quedar en la raíz del repositorio.
3. En **Settings → Pages → Build and deployment**, selecciona **Deploy from a branch**, rama **main** y carpeta **/(root)**; guarda.
4. GitHub mostrará el enlace de publicación, previsto como https://gael040.github.io/.

Referencia oficial: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

No subas la carpeta superior que contiene tus documentos de solicitudes de empleo: esta carpeta `portfolio` contiene todos los archivos necesarios.

## Edición

- `index.html`: estructura, enlaces y tarjetas de proyectos.
- `styles.css`: estilos base del contenido.
- `forest.css`: diseño del bosque, ventanas y adaptación a celular.
- `forest.js`: dibujo original en Canvas, personaje, movimiento y exploración.
- `navigation.js`: colisiones compartidas y búsqueda de rutas entre obstáculos.
- `forest-copy.js`: textos del bosque en los tres idiomas.
- `script.js`: traducciones del contenido y experiencia profesional. Modifica las tres traducciones para mantenerlas sincronizadas.
- `assets/Gael-Ordaz-CV-EN.pdf`: CV en inglés, proporcionado como `CV_Gael_Ordaz_Eng-1.pdf`.
- `assets/Gael-Ordaz-CV-ES.pdf`: CV en español, proporcionado como `Cv_español-1.pdf`.
- `assets/Gael-Ordaz-CV-DE.pdf`: CV en alemán, proporcionado como `cv_aleman.pdf`.

Todos los enlaces de descarga tienen el atributo `data-cv-download`. `setLanguage` actualiza su destino, idioma y nombre de descarga antes de actualizar las ventanas del mapa. El PDF siempre corresponde al idioma seleccionado, incluido al restaurar una selección guardada. Sin JavaScript se descarga el CV en inglés, que es el idioma predeterminado. Para reemplazar un CV, conserva el nombre de su archivo en `assets`.

Los contenidos profesionales proceden de los CV locales `CV_GAEL_ORDAZ.pdf` y `cv_statworkx_2.pdf`. Los enlaces y descripciones generales de repositorios se verificaron con la API pública de GitHub. No se atribuyen métricas de rendimiento ni resultados no documentados. Se omite el año del Datathon en la web porque el CV y el README del proyecto indican años distintos.

El bosque, los edificios y el personaje son dibujos originales hechos con Canvas; no requieren imágenes externas. Los gráficos de los proyectos son ilustraciones decorativas, no resultados experimentales. Las fuentes se cargan desde Google Fonts y tienen alternativas locales. No se utilizan analíticas, cookies de seguimiento, dependencias de compilación ni claves de API.
