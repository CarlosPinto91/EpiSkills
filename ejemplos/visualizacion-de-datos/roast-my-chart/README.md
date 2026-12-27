[EpiSkills](../../../) / [Visualización de datos](../) / [Roast My Chart](../../../skills/roast-my-chart/)

# Reingreso a 30 días

¿Por qué el **11 %** parece el doble del **10 %** en este gráfico? Para probar [Roast My Chart](../../../skills/roast-my-chart/SKILL.md) usé un gráfico de barras con datos simulados de dos grupos de 1.000 pacientes.

## Repite la prueba en ChatGPT

1. Abre el [gráfico de entrada en PNG](reingreso-a-30-dias.png?raw=true) y guarda la imagen.
2. Adjunta la imagen en un chat nuevo. Si quieres probarlo con una figura propia, retira antes cualquier dato que permita identificar a una persona.
3. Copia la instrucción y el enlace que compartí en [LinkedIn](https://www.linkedin.com/feed/update/urn:li:activity:7541880414890610689/).

```text
Revisa mi gráfico con Roast My Chart. Explícame qué corregirías y enlaza cada recomendación con su ficha.
https://github.com/holtzy/dataviz-skills/tree/main/roast-my-chart
```

Si el chat no puede abrir GitHub, adjunta [SKILL.md](../../../skills/roast-my-chart/SKILL.md) y los [ocho archivos de referencia](../../../skills/roast-my-chart/references/caveats/). Pídele que indique qué fichas pudo consultar.

## Tres cambios que hacen más clara la comparación

![Gráfico original con eje desde el 9 % y gráfico corregido con eje desde cero. La proporción es del 10 % en A y del 11 % en B.](comparacion.png)

| Prioridad | Qué muestra el ejemplo | Ficha de Data to Viz |
| --- | --- | --- |
| 🔴 Interpretación | Con el eje desde el 9 %, la altura visible de A representa un punto y la de B, dos. Al iniciar las barras en cero se recupera la proporción entre los valores. | [Eje vertical](https://raw.githubusercontent.com/holtzy/dataviz-caveat-flashcards/main/png/03-do-not-cut-y-axis-horiz.png) |
| 🟠 Lectura | Anotar **1 punto porcentual más en B** permite leer la diferencia directamente. | [Anotaciones](https://raw.githubusercontent.com/holtzy/dataviz-caveat-flashcards/main/png/55-annotate-your-chart-horiz.png) |
| 🟡 Diseño | Las etiquetas **10 %** y **11 %** conservan la información de 10,00 % y 11,00 % en estos datos. | [Redondeo](https://raw.githubusercontent.com/holtzy/dataviz-caveat-flashcards/main/png/50-round-your-numbers-horiz.png) |

[Gráfico de entrada](reingreso-a-30-dias.png) · [Gráfico corregido](reingreso-corregido.png) · [Datos simulados en CSV](datos-simulados.csv)

## Comprueba el resultado

| Grupo | Pacientes | Reingresos a 30 días | Proporción |
| --- | ---: | ---: | ---: |
| A | 1.000 | 100 | 10 % |
| B | 1.000 | 110 | 11 % |

Hubo **10 reingresos más por cada 1.000 pacientes** en B. La diferencia absoluta es de 1 punto porcentual (11 % − 10 %). Si se toma A como referencia, el aumento relativo es del 10 % (110 ÷ 100 − 1 = 0,10).

## Demostración en 15 segundos

<p align="center">
  <a href="demostracion.gif"><img src="demostracion.gif" width="370" alt="Demostración en ChatGPT. Se adjunta el gráfico de reingresos, se pide una revisión y se muestran las fichas del eje vertical, la anotación y el redondeo."></a>
</p>

[Ver la publicación de Carlos Andrés Pinto Díaz](https://www.linkedin.com/feed/update/urn:li:activity:7541880414890610689/) · [Abrir el GIF](demostracion.gif)

La demostración incluye fichas de [Data to Viz](https://github.com/holtzy/dataviz-caveat-flashcards) bajo [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/deed.es). La skill es de [Yan Holtz](https://github.com/holtzy/dataviz-skills/tree/4a3b72be8590f38e693b40c0a54c1aa5285a2472/roast-my-chart).
