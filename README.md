<p align="center"><img src="recursos/episkills-andes.webp" width="100%" alt="EpiSkills. Un oso de anteojos examina con una lupa los puntos de un mapa frente a una ciudad andina."></p>

En **EpiSkills** comparto las skills/habilidades de IA que he probado en epidemiología, salud pública y bioestadística. Cada una incluye un ejemplo con los archivos y la instrucción que usé para que puedas repetir la prueba.

### Instalar todas las skills en Codex y Claude Code

Con [Node.js](https://nodejs.org/es/download) y [Git](https://git-scm.com/downloads) instalados, abre la terminal en la carpeta de tu proyecto y ejecuta este comando.

```bash
npx skills add CarlosPinto91/EpiSkills -s "*" -a codex claude-code --copy -p
```

<details>
<summary>Instalar en una sola herramienta, usar Claude en la web o actualizar</summary>

**Solo Codex**

```bash
npx skills add CarlosPinto91/EpiSkills -s "*" -a codex --copy -p
```

**Solo Claude Code**

```bash
npx skills add CarlosPinto91/EpiSkills -s "*" -a claude-code --copy -p
```

**Claude en la web**

Descarga el ZIP de cada skill que quieras usar. En [Complementos de Claude](https://claude.ai/plugins), selecciona **Agregar → Cargar complemento** y sube el archivo sin descomprimir. [Guía de Anthropic](https://support.claude.com/es/articles/12512180-usar-habilidades-en-claude).

- [Descargar Roast My Chart (ZIP)](descargas/roast-my-chart.zip?raw=true)

**Actualizar la colección**

En Codex y Claude Code, repite el comando que usaste para instalar. Se añadirán las nuevas skills y se reemplazarán las copias locales de las que ya tenías. Guarda antes cualquier cambio propio.

</details>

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
