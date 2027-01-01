[EpiSkills](../../) / [Visualización de datos](../../ejemplos/visualizacion-de-datos/)

# Roast My Chart

Una skill de [Yan Holtz](https://github.com/holtzy) para revisar figuras, mapas y tableros antes de publicarlos. Acepta una imagen, el código que genera la figura o ambos. Usa [61 fichas de Data to Viz](references/caveats/) para señalar problemas concretos y proponer correcciones.

**[Probarla con el ejemplo de reingreso a 30 días](../../ejemplos/visualizacion-de-datos/roast-my-chart/)** · [Leer las instrucciones originales](SKILL.md)

## Cómo interpretar la revisión

| Prioridad | Qué conviene revisar |
| --- | --- |
| 🔴 Interpretación | Un eje recortado puede exagerar la diferencia entre dos barras. |
| 🟠 Lectura | Una anotación puede aclarar qué comparación interesa. |
| 🟡 Diseño | Las etiquetas pueden mostrar decimales que no aportan información. |

La revisión también indica qué funciona y qué queda por comprobar. Si compartes el código, puedes pedir que aplique los cambios y vuelva a generar la figura.

## Instalación

Con Node.js 20 o posterior y Git, ejecuta este comando en la carpeta del proyecto. Instala la skill en Codex y Claude Code sin activar actualizaciones automáticas.

```bash
npx CarlosPinto91/EpiSkills instalar roast-my-chart
```

Para instalarla manualmente, [descarga EpiSkills en ZIP](https://github.com/CarlosPinto91/EpiSkills/archive/refs/heads/main.zip), descomprime el archivo y copia la carpeta completa `skills/roast-my-chart` al directorio de skills de tu agente. Conserva la subcarpeta `references` para que pueda leer las fichas.

## Autoría y licencias

- [**Yan Holtz**](https://github.com/holtzy/dataviz-skills/tree/4a3b72be8590f38e693b40c0a54c1aa5285a2472/roast-my-chart) es el autor de `SKILL.md`, distribuido bajo la licencia MIT.
- [**Data to Viz**](https://www.data-to-viz.com) publica las [fichas originales](https://github.com/holtzy/dataviz-caveat-flashcards) bajo [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/deed.es), para uso no comercial con atribución.
- **Carlos Andrés Pinto Díaz** preparó la [demostración en español](https://www.linkedin.com/feed/update/urn:li:activity:7541880414890610689/) y el ejemplo con datos simulados.

El archivo `SKILL.md` y los ocho archivos de referencia se conservan sin cambios respecto de la [versión 4a3b72b](https://github.com/holtzy/dataviz-skills/tree/4a3b72be8590f38e693b40c0a54c1aa5285a2472/roast-my-chart). Consulta los [avisos de licencia](LICENSE.txt).
