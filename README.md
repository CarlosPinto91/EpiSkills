<p align="center">
  <a href="https://github.com/CarlosPinto91/EpiSkills/forks"><img src="https://img.shields.io/github/forks/CarlosPinto91/EpiSkills?style=for-the-badge&amp;color=4078c0" alt="Forks de EpiSkills"></a>
  <a href="https://github.com/CarlosPinto91/EpiSkills/stargazers"><img src="https://img.shields.io/github/stars/CarlosPinto91/EpiSkills?style=for-the-badge&amp;color=4078c0" alt="Estrellas de EpiSkills"></a>
  <a href="https://github.com/CarlosPinto91/EpiSkills/issues"><img src="https://img.shields.io/github/issues/CarlosPinto91/EpiSkills?style=for-the-badge&amp;color=d9b521" alt="Incidencias abiertas"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-79b322?style=for-the-badge" alt="Licencia MIT del código propio de EpiSkills"></a>
</p>

<p align="center"><img src="recursos/episkills-andes.webp" width="100%" alt="EpiSkills. Un oso de anteojos examina con una lupa los puntos de un mapa frente a una ciudad andina."></p>

En **EpiSkills** comparto las skills/habilidades de IA que he probado en epidemiología, salud pública y bioestadística. Cada una incluye un ejemplo con los archivos y la instrucción que usé para que puedas repetir la prueba.

---

<a name="instalar-en-codex-o-claude-code"></a>

### 💻 Instalar en Codex o Claude Code

Abre la carpeta de tu proyecto en Codex o Claude Code. Para instalar el catálogo completo y activar las actualizaciones automáticas, pídele que ejecute este comando.

~~~bash
npx CarlosPinto91/EpiSkills
~~~

- **Requisitos** · [Node.js 20 o posterior](https://nodejs.org/es/download) y [Git](https://git-scm.com/downloads).
- **[Elegir la aplicación](actualizador/#activar-la-suscripción)** · Si aparece un menú, elige la aplicación. Al terminar, abre una sesión nueva en el proyecto.
- **[Actualizaciones automáticas](actualizador/#cómo-cambia-el-horario)** · EpiSkills busca novedades **[cada jueves a las 11:00 a. m.](horario.json)** (hora local).
- **[Instalación puntual](actualizador/#instalación-puntual)** · Instala una skill o todo el catálogo sin activar las actualizaciones automáticas.

---

<!-- episkills:inicio -->

<a name="bioestadística"></a>

### 📊 Bioestadística

<table width="100%">
  <tr>
    <th width="296" align="left">Skill</th>
    <th width="420" align="left">¿Para qué sirve?</th>
    <th width="150" align="left">Enlaces</th>
  </tr>
  <tr>
    <td width="296" valign="middle" nowrap><a href="skills/academic-course-creator/"><img src="recursos/automaticos/academic-course-creator.png" width="48" height="48" alt="Academic Course Creator" align="center"></a> &nbsp; <strong><a href="skills/academic-course-creator/">Academic Course Creator</a></strong></td>
    <td width="420" valign="middle">Crea cursos en Quarto con lecciones, datos de práctica y ejercicios resueltos.</td>
    <td width="150" valign="middle" nowrap><a href="ejemplos/bioestadistica/academic-course-creator/">Probar</a>&nbsp;|&nbsp;<a href="skills/academic-course-creator/SKILL.md">Código</a></td>
  </tr>
</table>

---

<a name="investigación-clínica-y-epidemiológica"></a>

### 🔬 Investigación clínica y epidemiológica

<table width="100%">
  <tr>
    <th width="296" align="left">Skill</th>
    <th width="420" align="left">¿Para qué sirve?</th>
    <th width="150" align="left">Enlaces</th>
  </tr>
  <tr>
    <td width="296" valign="middle"><a href="ejemplos/investigacion/citas/"><img src="recursos/automaticos/verify-refs.png" width="48" height="48" alt="Verificación de citas y datos" align="center"></a> &nbsp; <strong><a href="ejemplos/investigacion/citas/">Verificación de citas y datos</a></strong></td>
    <td width="420" valign="middle">Verifican las referencias bibliográficas, buscan el texto completo de los estudios y ayudan a contrastar las cifras y afirmaciones del documento con los resultados originales.</td>
    <td width="150" valign="middle" nowrap><a href="ejemplos/investigacion/citas/ejemplo/">Probar</a>&nbsp;|&nbsp;<a href="ejemplos/investigacion/#citas">Ver skills</a></td>
  </tr>
</table>

---

<a name="visualización-de-datos"></a>

### 📈 Visualización de datos

<table width="100%">
  <tr>
    <th width="296" align="left">Skill</th>
    <th width="420" align="left">¿Para qué sirve?</th>
    <th width="150" align="left">Enlaces</th>
  </tr>
  <tr>
    <td width="296" valign="middle" nowrap><a href="skills/roast-my-chart/"><img src="recursos/roast-my-chart.png" width="48" height="48" alt="Roast My Chart" align="center"></a> &nbsp; <strong><a href="skills/roast-my-chart/">Roast My Chart</a></strong></td>
    <td width="420" valign="middle">Detecta errores en gráficos y propone correcciones.</td>
    <td width="150" valign="middle" nowrap><a href="ejemplos/visualizacion-de-datos/roast-my-chart/">Probar</a>&nbsp;|&nbsp;<a href="skills/roast-my-chart/SKILL.md">Código</a></td>
  </tr>
  <tr>
    <td width="296" valign="middle" nowrap><a href="skills/motion-educator/"><img src="recursos/automaticos/motion-educator.png" width="48" height="48" alt="Motion Educator" align="center"></a> &nbsp; <strong><a href="skills/motion-educator/">Motion Educator</a></strong></td>
    <td width="420" valign="middle">Convierte el contenido de un artículo científico en un video educativo con animaciones 3D, narración y subtítulos.</td>
    <td width="150" valign="middle" nowrap><a href="ejemplos/visualizacion-de-datos/motion-educator/">Probar</a>&nbsp;|&nbsp;<a href="skills/motion-educator/SKILL.md">Código</a></td>
  </tr>
</table>

<!-- episkills:fin -->

---

### 📖 Ayuda y licencias

- **[Guía del actualizador](actualizador/)** · Consulta el estado de la instalación, busca novedades o desactiva la actualización semanal.
- **[Cómo contribuir](CONTRIBUTING.md)** · Comparte una skill con un ejemplo que otras personas puedan repetir.
- **[Seguridad](SECURITY.md)** · Consulta cómo comunicar una vulnerabilidad de forma privada.
- **[Licencia MIT](LICENSE)** · Cubre el código propio de EpiSkills. Las skills y los recursos de terceros conservan [sus licencias originales](CONTRIBUTING.md#licencias-de-terceros).
