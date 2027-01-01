[EpiSkills](../../) / [Bioestadística](../../ejemplos/bioestadistica/)

# Academic Course Creator

Una skill de [Arun Mitra](https://github.com/drarunmitra) para crear cursos en Quarto. Define el programa en `course.yml` y lo usa para organizar las lecciones, los ejemplos resueltos, los ejercicios y los datos de práctica. También permite preparar diapositivas y bancos de preguntas para Moodle.

**[Probarla con un curso de bioestadística aplicada al VIH](../../ejemplos/bioestadistica/academic-course-creator/)** · [Abrir el aula](https://aula-bioestadistica-vih.carlos9106.chatgpt.site/) · [Leer las instrucciones originales](SKILL.md)

## Qué puedes probar en el aula

| Si quieres… | Empieza aquí |
| --- | --- |
| Aprender R desde el navegador | [Elige uno de los 12 ejercicios](https://aula-bioestadistica-vih.carlos9106.chatgpt.site/ejercicios.html) y sigue la guía del editor. |
| Revisar un error de cálculo | [En el ejercicio 10](https://aula-bioestadistica-vih.carlos9106.chatgpt.site/day1/estratos.html#ejercicio-10), compara el recuento de pruebas de carga viral con el de personas. |
| Preparar un informe de seguimiento | [Abre tu informe](https://aula-bioestadistica-vih.carlos9106.chatgpt.site/informe.html) para revisar los resultados que hayas verificado y descargarlos en Word o Quarto. |

Para este ejemplo, Carlos Andrés Pinto Díaz adaptó el curso al aprendizaje autónomo en español. El aula utiliza webR y añade una revisión del código, gráficos e interpretaciones que cada estudiante puede incorporar a su informe. El [prompt del ejemplo](../../ejemplos/bioestadistica/academic-course-creator/#crea-tu-propio-curso-con-codex) pide esas funciones de manera explícita.

## Instalación

Para hacer los ejercicios basta con abrir el aula. Para crear un curso como este, abre una carpeta de proyecto en Codex y [copia el prompt completo](../../ejemplos/bioestadistica/academic-course-creator/#crea-tu-propio-curso-con-codex). Incluye la instalación desde GitHub y la creación del curso en una sola instrucción.

Para instalar solo esta skill, abre la terminal en la carpeta del proyecto con Node.js 20 o posterior y Git. El mismo comando prepara Codex y Claude Code sin activar actualizaciones automáticas.

```bash
npx CarlosPinto91/EpiSkills instalar academic-course-creator
```

También puedes [descargar la skill en ZIP](../../descargas/academic-course-creator.zip?raw=true). Para instalarla manualmente, descomprime la carpeta `academic-course-creator` en el directorio de skills de tu agente. Conserva las [plantillas](assets/) y las [referencias](references/).

El entorno donde construyas el sitio debe tener Quarto y Git, además de R si el curso lo utiliza. Pide a Codex que compruebe las dependencias y pruebe los ejercicios en el navegador antes de compartirlo.

## Autoría y licencia

- [**Arun Mitra**](https://github.com/drarunmitra/research-skills/tree/e1a44adcae7df60bab324ed4512a108922fe5d38/academic-course-creator) es el autor de Academic Course Creator. Se conservan sin cambios `SKILL.md`, los siete archivos de `assets/` y las cuatro referencias de la versión **1.1.0** (revisión [`e1a44ad`](https://github.com/drarunmitra/research-skills/commit/e1a44adcae7df60bab324ed4512a108922fe5d38)), bajo [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es). Consulta la [licencia](LICENSE.txt).
- **Carlos Andrés Pinto Díaz** preparó la [demostración, los datos simulados y el informe de seguimiento](../../ejemplos/bioestadistica/academic-course-creator/) para EpiSkills.
