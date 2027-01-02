[← Volver a EpiSkills](./)

# Cómo añadir una skill que ya probaste

En EpiSkills cada entrada parte de una prueba que otra persona puede repetir. Usa como modelo [Roast My Chart](skills/roast-my-chart/) y su [ejemplo de reingreso a 30 días](ejemplos/visualizacion-de-datos/roast-my-chart/).

### Autoría y colaboración

Quien prepara el cambio conserva la autoría principal del commit. Si [Codex](https://github.com/codex) participó en su elaboración, incluye este crédito al final del mensaje, después de una línea en blanco.

~~~text
Co-authored-by: Codex <267193182+codex@users.noreply.github.com>
~~~

Las actualizaciones automáticas del catálogo y del horario conservan la autoría de GitHub Actions.

## 1. Elige la categoría

La carpeta del ejemplo determina en qué tabla aparece la skill. Por ejemplo, la prueba de Roast My Chart está en [`ejemplos/visualizacion-de-datos/roast-my-chart/`](ejemplos/visualizacion-de-datos/roast-my-chart/). Si es la primera skill de una categoría, GitHub crea la tabla y el índice de ejemplos al publicarla.

Usa minúsculas, números y guiones para las carpetas. Para personalizar el título de una categoría, escribe un encabezado como `## Visualización de datos` en `ejemplos/<categoria>/README.md`, antes de la tabla.

### Varias skills para un mismo ejercicio

Para reunir varias skills en una subcategoría, sigue el [ejemplo de verificación de citas y datos](ejemplos/investigacion/citas/). En `ejemplos/<categoria>/<subcategoria>/` coloca el ejercicio común en `README.md` y crea una [ficha](ejemplos/investigacion/citas/ficha.json) como esta.

~~~json
{
  "tipo": "subcategoria",
  "nombre": "Verificación de citas y datos",
  "descripcion": "Verifican las referencias bibliográficas, buscan el texto completo de los estudios y ayudan a contrastar las cifras y afirmaciones del documento con los resultados originales."
}
~~~

Dentro de esa carpeta, crea una carpeta por skill con su ejemplo y su `ficha.json`. El campo opcional `paso` acepta enteros positivos y ordena las skills según la secuencia de trabajo. Las que no tengan número se muestran después, por nombre. Cada skill mantiene una sola copia en `skills/<nombre>/`.

En `descripcion` explica qué hacen las skills en conjunto. Este texto aparece en la columna **¿Para qué sirve?** de la portada. El caso práctico va en el README del ejercicio, al que se llega con **Probar**. **Ver skills** lleva a la tabla de la subcategoría.

## 2. Publica los archivos en `main`

Usa el mismo identificador en las dos rutas y en el campo `name` de `SKILL.md`. En este ejemplo es `roast-my-chart`.

| Archivo | Qué incluir |
| --- | --- |
| [`skills/roast-my-chart/SKILL.md`](skills/roast-my-chart/SKILL.md) | La skill con `name` y `description`. Conserva los archivos de apoyo y las licencias en la misma carpeta. |
| [`ejemplos/visualizacion-de-datos/roast-my-chart/README.md`](ejemplos/visualizacion-de-datos/roast-my-chart/README.md) | La prueba reproducible con título, instrucción y enlaces a los archivos de entrada y salida. |

En el [README de la skill](skills/roast-my-chart/) puedes indicar el nombre visible en el título, la autoría y la versión probada. Para Claude en la web, prepara también el ZIP en `descargas/<nombre>.zip` y regénéralo cuando cambie la skill. Si una licencia impide redistribuirla, enlaza la fuente y publica tu propia prueba.

## 3. Revisa el catálogo automático

[GitHub Actions](https://github.com/CarlosPinto91/EpiSkills/actions/workflows/horario-readme.yml) ordena las skills por nombre, agrupa las filas por categoría y actualiza el [catálogo principal](README.md) y el [índice de ejemplos](ejemplos/visualizacion-de-datos/). El ícono y el nombre abren la carpeta de la skill. **Probar** abre el ejemplo y **Código** abre `SKILL.md`.

Si subes los archivos por separado, la fila aparecerá cuando estén la skill y el ejemplo. Usa una sola categoría por skill. Al mover el ejemplo a otra categoría, la fila también se mueve. Los cambios manuales entre los marcadores `episkills:inicio` y `episkills:fin` se reemplazan en la próxima generación.

### Íconos automáticos

GitHub Actions genera un PNG de 144 × 144 píxeles y lo muestra a 48 × 48 en las dos tablas. El generador reconoce palabras clave en español e inglés en el nombre, la descripción, el ejemplo y la categoría. Usa el mismo estilo de [Roast My Chart](recursos/roast-my-chart.png) y combina un símbolo con un detalle naranja según la tarea. Por ejemplo, para limpiar datos dibuja una base de datos con destellos.

Si quieres elegir el símbolo, añade un campo como `"icono": "mapa"` en el archivo `ficha.json` del ejemplo.

<details>
<summary><strong>Ver los 18 símbolos y sus nombres para ficha.json</strong></summary>

![Ejemplos de íconos automáticos de EpiSkills](recursos/guia/iconos.png)

| Fila | Símbolos de izquierda a derecha |
| --- | --- |
| 1 | `mapa`, `poblacion`, `brote`, `vigilancia`, `vacunas`, `salud` |
| 2 | `tasas`, `regresion`, `supervivencia`, `metaanalisis`, `estadistica`, `graficos` |
| 3 | `datos`, `tabla`, `calendario`, `calculadora`, `evidencia`, `informe` |

</details>

Los PNG generados se guardan en `recursos/automaticos/`. Para usar una imagen propia, coloca un PNG cuadrado en `recursos/<nombre>.png`. Esa imagen tiene prioridad y se conserva intacta.

### Textos del catálogo

Por defecto se usan el título de la skill, la primera frase de `description` y el título del ejemplo. Si quieres textos más cortos o una descripción en español, guarda un [`ficha.json`](ejemplos/visualizacion-de-datos/roast-my-chart/ficha.json) junto al README del ejemplo. Cada campo es opcional.

```json
{
  "nombre": "Roast My Chart",
  "descripcion": "Detecta errores en gráficos y propone correcciones.",
  "ejemplo": "Reingreso a 30 días con datos simulados de dos grupos."
}
```

La [instalación automática](actualizador/) detecta las skills válidas en `skills/` aunque la fila siga pendiente. Publica los archivos juntos para que la prueba y el ícono estén disponibles desde el principio.

## 4. Documenta la prueba

```markdown
# [La pregunta que querías resolver]

**Skill** · [Nombre y enlace a la versión probada]

**Herramienta** · [Dónde hiciste la prueba]

## Repite la prueba

[Enlace al archivo de entrada y descripción breve de los datos]

> [Instrucción que usaste]

## Qué ocurrió

[Resultado observado y enlace a la salida]

## Cómo comprobarlo

[Un cálculo, una referencia o una comparación que permita verificar el resultado]

[Qué quedó pendiente o en qué situaciones cambiaría la interpretación]
```

Antes de publicar, abre los enlaces y repite la prueba con los archivos que vas a compartir. Comprueba que los ejemplos y las capturas estén libres de identificadores personales.
