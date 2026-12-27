<p align="center"><img src="recursos/episkills-andes.webp" width="100%" alt="EpiSkills. Un oso de anteojos examina con una lupa los puntos de un mapa frente a una ciudad andina."></p>

En **EpiSkills** comparto las skills/habilidades de IA que he probado en epidemiología, salud pública y bioestadística. Cada una incluye un ejemplo con los archivos y la instrucción que usé para que puedas repetir la prueba.

### Instalar todas las skills en Codex o Claude

Con [Node.js](https://nodejs.org/es/download) y [Git](https://git-scm.com/downloads) instalados, abre la terminal en la carpeta de tu proyecto. Después de `-a`, deja `codex` para Codex, `claude-code` para Claude Code o ambos.

```bash
npx skills add CarlosPinto91/EpiSkills -s "*" -a codex claude-code --copy -p
```

### Recibir nuevas skills automáticamente

Ejecuta este comando una vez en la carpeta de tu proyecto y elige **Codex**, **Claude Code** o **ambos**. También funciona si ya instalaste EpiSkills.

```bash
npx "github:CarlosPinto91/EpiSkills#auto-v1.0.0" activar
```

EpiSkills instala las skills actuales y revisa si hay novedades todos los días a las **10:00** (hora local). [Consultar el estado o desactivar las actualizaciones](actualizador/).

## Visualización de datos

<table width="100%">
  <tr>
    <th width="296" align="left">Skill</th>
    <th width="420" align="left">¿Para qué sirve?</th>
    <th width="150" align="left">Enlaces</th>
  </tr>
  <tr>
    <td width="296" valign="middle" nowrap><a href="skills/roast-my-chart/"><img src="recursos/roast-my-chart.png" width="48" height="48" alt="" align="center"></a> &nbsp; <strong><a href="skills/roast-my-chart/">Roast My Chart</a></strong></td>
    <td width="420" valign="middle">Detecta errores en gráficos y propone correcciones.</td>
    <td width="150" valign="middle" nowrap><a href="ejemplos/visualizacion-de-datos/roast-my-chart/">Probar</a>&nbsp;|&nbsp;<a href="skills/roast-my-chart/SKILL.md">Código</a></td>
  </tr>
</table>

<p align="center"><a href="https://github.com/CarlosPinto91">Carlos Andrés Pinto Díaz</a> &nbsp;·&nbsp; <a href="CONTRIBUTING.md">Cómo añadir una skill</a></p>
