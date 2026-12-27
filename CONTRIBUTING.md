[← Volver a EpiTeca](./)

# Cómo añadir una skill que ya probaste

En EpiTeca cada entrada parte de una prueba que otra persona puede repetir. Usa como modelo [Roast My Chart](skills/roast-my-chart/) y su [ejemplo de reingreso a 30 días](ejemplos/visualizacion-de-datos/roast-my-chart/).

## 1. Elige la categoría

Agrupa las pruebas por la tarea que resuelven. Un gráfico de reingresos pertenece a **Visualización de datos** porque la prueba evalúa cómo se presenta la información. Si la próxima tarea necesita otra categoría, crea la carpeta cuando tengas el primer ejemplo.

## 2. Guarda la skill y el ejemplo

| Dónde | Qué incluir |
| --- | --- |
| `skills/<nombre>/` | La skill, sus referencias y los avisos de licencia. En el README identifica al autor, enlaza la versión probada y explica cómo usarla. |
| `ejemplos/<categoria>/<nombre>/` | La instrucción que usaste, el archivo de entrada y un resultado que se pueda verificar. Usa datos simulados o públicos aptos para compartir. |
| `ejemplos/<categoria>/README.md` | Un enlace a la prueba y otro a la skill. |
| [Catálogo principal](README.md#catálogo) | Una fila con la categoría, la skill, su utilidad y el ejemplo. |

Si una licencia no permite redistribuir la skill, enlaza la fuente y publica tu propia prueba. Señala cualquier cambio que hayas hecho al material original.

## 3. Copia esta plantilla para el ejemplo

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
