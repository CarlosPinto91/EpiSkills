[← Volver a EpiSkills](./)

# Cómo añadir una skill que ya probaste

En EpiSkills cada entrada parte de una prueba que otra persona puede repetir. Usa como modelo [Roast My Chart](skills/roast-my-chart/) y su [ejemplo de reingreso a 30 días](ejemplos/visualizacion-de-datos/roast-my-chart/).

## 1. Elige la categoría

Agrupa las pruebas por la tarea que resuelven. Un gráfico de reingresos pertenece a **Visualización de datos** porque la prueba evalúa cómo se presenta la información. Si la próxima tarea necesita otra categoría, crea la carpeta cuando tengas el primer ejemplo.

## 2. Guarda la skill y el ejemplo

| Dónde | Qué incluir |
| --- | --- |
| `skills/<nombre>/` | La skill, sus referencias y los avisos de licencia. En el README identifica al autor, enlaza la versión probada y explica cómo usarla. |
| `ejemplos/<categoria>/<nombre>/` | La instrucción que usaste, el archivo de entrada y un resultado que se pueda verificar. Usa datos simulados o públicos aptos para compartir. |
| `recursos/<nombre>.png` | Un icono cuadrado para la skill. La tabla lo muestra a 48 × 48 píxeles. |
| `descargas/<nombre>.zip` | Para Claude en la web, comprime la carpeta de la skill con su `SKILL.md`, archivos de apoyo y licencias. |
| `ejemplos/<categoria>/README.md` | Una fila con la skill, el ejemplo y los enlaces a la prueba y al código. |
| [Catálogo principal](README.md) | Una fila en la tabla de su categoría. |

Los comandos de instalación incluyen todas las carpetas de `skills/` que contienen una skill válida. Al actualizar una skill, regenera también su ZIP para Claude en la web.

Para que la skill llegue en la próxima [actualización automática](actualizador/), publícala en `main` como `skills/<nombre>/SKILL.md`. Usa el mismo nombre en el campo `name` y en la carpeta, con minúsculas, números y guiones. El actualizador detecta las carpetas nuevas sin que tengas que cambiar el comando de instalación.

Si una licencia no permite redistribuir la skill, enlaza la fuente y publica tu propia prueba. Señala cualquier cambio que hayas hecho al material original.

## 3. Añade una fila al catálogo

Si la categoría ya existe, copia solo el segundo bloque `<tr>…</tr>` de la plantilla y pégalo antes de `</table>` en esa categoría. Las nuevas skills comparten el encabezado y la tabla. Para abrir otra categoría, usa el bloque completo.

Sustituye `CATEGORIA` y `NOMBRE` por los nombres de las carpetas. El icono y el nombre abren la página de la skill. **Probar** abre el ejemplo con sus archivos y **Código** abre las instrucciones originales. Actualiza también la tabla de ejemplos de la categoría con las rutas relativas a esa carpeta.

```markdown
## Nombre de la categoría

<table width="100%">
  <tr>
    <th width="296" align="left">Skill</th>
    <th width="420" align="left">¿Para qué sirve?</th>
    <th width="150" align="left">Enlaces</th>
  </tr>
  <tr>
    <td width="296" valign="middle" nowrap><a href="skills/NOMBRE/"><img src="recursos/NOMBRE.png" width="48" height="48" alt="" align="center"></a> &nbsp; <strong><a href="skills/NOMBRE/">Nombre de la skill</a></strong></td>
    <td width="420" valign="middle">Describe en una frase la tarea que resuelve.</td>
    <td width="150" valign="middle" nowrap><a href="ejemplos/CATEGORIA/NOMBRE/">Probar</a>&nbsp;|&nbsp;<a href="skills/NOMBRE/SKILL.md">Código</a></td>
  </tr>
</table>
```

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
