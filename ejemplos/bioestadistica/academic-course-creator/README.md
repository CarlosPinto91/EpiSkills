[EpiSkills](../../../) / [Bioestadística](../) / [Academic Course Creator](../../../skills/academic-course-creator/)

# Bioestadística aplicada al VIH con Quarto y R

¿Cómo puede haber **72 pruebas válidas** de carga viral y una cobertura del **80 %** entre 80 personas elegibles? En el ejercicio 10 puedes probar dos formas de calcular el indicador y ver qué cambia en el informe.

Preparé este [curso de 6 lecciones y 12 ejercicios](https://aula-bioestadistica-vih.carlos9106.chatgpt.site/) con Codex y [Academic Course Creator 1.1.0](../../../skills/academic-course-creator/SKILL.md). Todos los registros son simulados. Puedes practicar en el navegador sin instalar R ni descargar archivos.

**[Ir al ejercicio 10](https://aula-bioestadistica-vih.carlos9106.chatgpt.site/day1/estratos.html#ejercicio-10)** · [Copiar el prompt para Codex](#crea-tu-propio-curso-con-codex) · [Ver la demostración](#demostración-en-23-segundos)

## Repite la prueba en el navegador

1. Abre el [ejercicio 10](https://aula-bioestadistica-vih.carlos9106.chatgpt.site/day1/estratos.html#ejercicio-10) y pulsa **Insertar código**. El aula ya preparó las tablas de los ejercicios anteriores.
2. En la línea 4, sustituye `con_cv <- unique(validas$id)` por `con_cv <- validas$id`. Pulsa **Ejecutar**. El editor te indica dónde se produce el error y cómo contar a cada persona una sola vez.
3. Recupera `con_cv <- unique(validas$id)` y vuelve a ejecutar. Debajo del gráfico, escribe qué revisarías en los registros de quienes quedaron sin resultado válido.
4. Abre [tu informe](https://aula-bioestadistica-vih.carlos9106.chatgpt.site/informe.html) en el mismo navegador. Verás el código que ejecutaste, el resultado verificado, el gráfico y tu interpretación. Puedes añadir tu nombre y descargar el informe en Word o Quarto.

## Comprueba el resultado

![Cobertura de carga viral. De las 80 personas elegibles, 64 tienen resultado válido y 16 quedan sin resultado válido.](cobertura.png)

Las 72 pruebas corresponden a **64 personas**. Ocho tienen dos mediciones válidas. Si cuentas las filas, obtienes 72 ÷ 80 = 90 %. Si cuentas los identificadores únicos, obtienes 64 ÷ 80 = **80 %**. La diferencia es de **10 puntos porcentuales**.

En este ejercicio se incluyen las personas en tratamiento antirretroviral (TAR) activo con al menos seis meses completos al 31 de diciembre de 2025. Se aceptan las pruebas de rutina del año con un resultado numérico de cero o más copias/mL.

```r
validas <- subset(cv, id %in% elegibles$id &
  fecha >= inicio & fecha <= corte &
  tipo == "rutina" & !is.na(copias) & copias >= 0)
con_cv <- unique(validas$id)
round(100 * length(con_cv) / nrow(elegibles), 1)
```

## Del ejercicio al informe de seguimiento

Los seis primeros ejercicios cubren duplicados, tiempos de seguimiento, datos faltantes, estadística descriptiva e intervalos de confianza. Los seis siguientes usan el padrón de tratamiento y el registro de laboratorio para calcular tres indicadores.

| Indicador al cierre de 2025 | Regla del ejercicio | Resultado |
| --- | --- | ---: |
| Personas en TAR activo | Conservar el último estado de cada persona al cierre y contar las activas. | **96** |
| Cobertura de carga viral | Contar las personas con al menos un resultado válido entre las 80 elegibles. | **64/80 = 80 %** |
| Supresión viral | Entre las 64 evaluadas, contar aquellas cuya última medición válida fue inferior a 1.000 copias/mL. | **56/64 = 87,5 %** |

Quedan **16 personas elegibles sin resultado válido**. Antes de interpretar la brecha conviene revisar las fechas, los resultados pendientes y el cruce de identificadores. El 87,5 % describe al grupo evaluado. Para aplicar este análisis a otro programa, revisa primero sus definiciones de elegibilidad, periodo y supresión.

**[Informe completo en Word](informe.docx?raw=true)** · [Fuente reutilizable en Quarto](informe.qmd) · [Gráfico de cobertura](cobertura.png)

El ejemplo de informe contiene los 12 resultados y las interpretaciones de una sesión de práctica. En el archivo Quarto puedes cambiar el parámetro `anio` de `2025` a `2026` para repetir el análisis con otro corte simulado.

## Crea tu propio curso con Codex

Abre una carpeta de proyecto en Codex y pega este prompt. Para enseñar otro evento de interés en salud pública, cambia la población, los indicadores y las reglas de cálculo.

```text
Instala la skill academic-course-creator desde GitHub si aún no está instalada.
https://github.com/drarunmitra/research-skills/tree/main/academic-course-creator

Úsala para crear un curso web en español con Quarto y R sobre bioestadística
aplicada al VIH para principiantes. Prepara 6 lecciones y 12 ejercicios.
Usa los CSV simulados de la carpeta datos y las preguntas de verificar.R de
https://github.com/CarlosPinto91/EpiSkills/tree/main/ejemplos/bioestadistica/academic-course-creator

Empieza por la calidad de los datos, la estadística descriptiva y los
intervalos de confianza. Después enseña a depurar el padrón y el registro
de laboratorio para calcular las personas en TAR activo, la cobertura de
carga viral y la supresión viral al cierre de 2025.

Toma las reglas de cálculo de verificar.R. Permite consultar la solución
paso a paso después de intentar el ejercicio.

Integra webR. Después de cada pregunta explica qué escribir en el editor.
Al pulsar Ejecutar, comprueba el código y el resultado sin pedir otra respuesta.
Si hay un error, señala la línea, explica la causa y sugiere cómo corregirlo.
Si el cálculo es correcto, muestra un gráfico y explica cómo interpretarlo.

Incorpora al informe de seguimiento el código del estudiante, cada resultado
verificado, su gráfico y la interpretación editable. Permite añadir el nombre
y descargar el informe en Word o Quarto. Prueba los 12 ejercicios y ambas
descargas. Comprueba que contar pruebas repetidas en el ejercicio 10 genere
una pista y que el informe conserve solo el último cálculo correcto.
```

La skill aporta la estructura de Quarto y las plantillas docentes. Para esta aula se añadieron la revisión del código en el navegador y la generación progresiva del informe. Las páginas que genere Codex pueden variar. Usa los cálculos de referencia para comprobarlas.

## Archivos para repetir el análisis

| Entrada simulada | Contenido | Ejercicios |
| --- | --- | --- |
| [Primera consulta](datos/vih.csv) | 712 filas, incluidas 12 copias exactas. | 1 a 6 |
| [Padrón de TAR](datos/padron.csv) | 136 movimientos de 120 personas. | 7 a 10 |
| [Carga viral](datos/cv.csv) | 93 registros de laboratorio antes de aplicar los filtros. | 10 a 12 |

El [código de comprobación en R](verificar.R) contiene las 12 preguntas, los cálculos y los valores esperados. Para comprobarlos fuera del aula, ejecuta `Rscript verificar.R` desde esta carpeta con la subcarpeta `datos/` intacta. Basta con R base y sus paquetes estándar. La tabla de primera consulta y el padrón de TAR representan grupos distintos. Solo el padrón y el laboratorio comparten identificadores.

## Demostración en 23 segundos

<p align="center">
  <a href="demostracion.gif"><img src="demostracion.gif" width="420" alt="Demostración en Codex. Se instala la skill, se crea el curso, se corrige el recuento de carga viral en R y se obtiene el informe de seguimiento."></a>
</p>

[Abrir el GIF](demostracion.gif) · [Explorar el curso](https://aula-bioestadistica-vih.carlos9106.chatgpt.site/) · [Ver la versión original de la skill](https://github.com/drarunmitra/research-skills/tree/e1a44adcae7df60bab324ed4512a108922fe5d38/academic-course-creator)

Carlos Andrés Pinto Díaz preparó el curso y la demostración a partir de [Academic Course Creator de Arun Mitra](../../../skills/academic-course-creator/), disponible bajo [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es).
