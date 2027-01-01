<p align="center"><img src="recursos/episkills-andes.webp" width="100%" alt="EpiSkills. Un oso de anteojos examina con una lupa los puntos de un mapa frente a una ciudad andina."></p>

En **EpiSkills** comparto las skills/habilidades de IA que he probado en epidemiología, salud pública y bioestadística. Cada una incluye un ejemplo con los archivos y la instrucción que usé para que puedas repetir la prueba.

### Instalar en Codex y Claude Code

Con [Node.js 20 o posterior](https://nodejs.org/es/download) y [Git](https://git-scm.com/downloads), abre la terminal en la carpeta del proyecto. El mismo comando prepara las dos aplicaciones. Puedes usar cualquiera de ellas.

~~~bash
npx CarlosPinto91/EpiSkills instalar
~~~

Para instalar **solo las tres skills de [verificación de citas](ejemplos/investigacion/)**, usa `npx CarlosPinto91/EpiSkills instalar citas`. Abre una sesión nueva en el proyecto. Estas instalaciones puntuales conservan tus cambios locales y no activan tareas programadas.

<details>
<summary><strong>Recibir actualizaciones automáticas de todo el catálogo</strong></summary>

Si prefieres una suscripción, ejecuta este comando y elige Codex, Claude Code o ambos.

```bash
npx CarlosPinto91/EpiSkills
```

EpiSkills instala todas las skills y activa las **actualizaciones automáticas**. Las novedades se descargan **[cada jueves a las 11:00 a. m.](horario.json)** (hora local). [Gestionar las actualizaciones](actualizador/).

</details>

<!-- episkills:inicio -->

## Bioestadística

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

## Investigación clínica y epidemiológica

<table width="100%">
  <tr>
    <th width="296" align="left">Skill</th>
    <th width="420" align="left">¿Para qué sirve?</th>
    <th width="150" align="left">Enlaces</th>
  </tr>
  <tr>
    <td width="296" valign="middle" nowrap><a href="skills/fulltext-retrieval/"><img src="recursos/automaticos/fulltext-retrieval.png" width="48" height="48" alt="Full-Text Retrieval" align="center"></a> &nbsp; <strong><a href="skills/fulltext-retrieval/">Full-Text Retrieval</a></strong></td>
    <td width="420" valign="middle">Busca artículos de acceso abierto por DOI y registra cuáles quedan pendientes.</td>
    <td width="150" valign="middle" nowrap><a href="ejemplos/investigacion/fulltext-retrieval/">Probar</a>&nbsp;|&nbsp;<a href="skills/fulltext-retrieval/SKILL.md">Código</a></td>
  </tr>
  <tr>
    <td width="296" valign="middle" nowrap><a href="skills/self-review/"><img src="recursos/automaticos/self-review.png" width="48" height="48" alt="Self-Review" align="center"></a> &nbsp; <strong><a href="skills/self-review/">Self-Review</a></strong></td>
    <td width="420" valign="middle">Revisa un borrador y permite rastrear sus cifras hasta las tablas del estudio original.</td>
    <td width="150" valign="middle" nowrap><a href="ejemplos/investigacion/self-review/">Probar</a>&nbsp;|&nbsp;<a href="skills/self-review/SKILL.md">Código</a></td>
  </tr>
  <tr>
    <td width="296" valign="middle" nowrap><a href="skills/verify-refs/"><img src="recursos/automaticos/verify-refs.png" width="48" height="48" alt="Verify Refs" align="center"></a> &nbsp; <strong><a href="skills/verify-refs/">Verify Refs</a></strong></td>
    <td width="420" valign="middle">Comprueba las referencias y enlaza cada afirmación identificada con su fuente para revisarla.</td>
    <td width="150" valign="middle" nowrap><a href="ejemplos/investigacion/verify-refs/">Probar</a>&nbsp;|&nbsp;<a href="skills/verify-refs/SKILL.md">Código</a></td>
  </tr>
</table>

## Visualización de datos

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
</table>

<!-- episkills:fin -->

<p align="center"><a href="https://github.com/CarlosPinto91">Carlos Andrés Pinto Díaz</a> &nbsp;·&nbsp; <a href="CONTRIBUTING.md">Cómo añadir una skill</a></p>
