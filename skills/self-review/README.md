[EpiSkills](../../) / [Investigación clínica y epidemiológica](../../ejemplos/investigacion/) / [Verificación de citas y datos](../../ejemplos/investigacion/citas/)

# Self-Review

Una skill de [Yoojin Nam](https://github.com/Yoojin-nam) para revisar un manuscrito antes de enviarlo a una revista. Señala posibles objeciones de los revisores y propone correcciones. Una de sus fases permite contrastar las cifras del borrador con las fuentes que las respaldan.

**[Probarla con los resultados del informe de Monteluz](../../ejemplos/investigacion/citas/self-review/)** · [Ver el ejercicio completo](../../ejemplos/investigacion/citas/ejemplo/) · [Leer las instrucciones originales](SKILL.md)

## Qué revisar antes de cambiar un porcentaje

| Pregunta | Qué comprobé en el informe de Monteluz |
| --- | --- |
| ¿A quién se refiere la frase? | El [párrafo de resultados](../../ejemplos/investigacion/citas/informe.md) habla de todos los participantes. |
| ¿Qué se compara? | La incidencia de diabetes tipo 2 con la intervención sobre el estilo de vida frente al placebo. |
| ¿Qué fila respalda la frase? | La [tabla 2 del artículo](https://pmc.ncbi.nlm.nih.gov/articles/PMC1370926/#T2) muestra una reducción del 58 % en el análisis global y del 71 % en las personas de 60 años o más. |

Para el ejemplo usé la [fase de cotejo numérico con la fuente](references/phases/phase2_5a_source_fidelity.md). El [informe en Word](../../ejemplos/investigacion/citas/Informe-Monteluz.docx?raw=true) permite aceptar o rechazar la corrección. Algunas revisiones especializadas de MedSci Skills requieren otras skills del proyecto original.

## Instalación

Para instalar solo Self-Review, abre la carpeta del proyecto en Codex o Claude Code y pídele que ejecute este comando. Necesitas Node.js 20 o posterior y Git.

~~~bash
npx CarlosPinto91/EpiSkills instalar self-review
~~~

Abre una sesión nueva en el proyecto. Esta instalación prepara las dos aplicaciones sin activar actualizaciones automáticas. Los scripts del ejercicio usan Python 3.10 o posterior.

[Instalar juntas las tres skills de verificación](../../ejemplos/investigacion/citas/#instalar-las-tres-skills) · [Descargar Self-Review en ZIP](../../descargas/self-review.zip?raw=true)

## Autoría y licencia

- [**Yoojin Nam**](https://github.com/Aperivue/medsci-skills/blob/912ef1f02f6f9e14f83f79f5502785d02df78b1c/CONTRIBUTORS.md#maintainer) creó y mantiene MedSci Skills. EpiSkills conserva las instrucciones, el código y los recursos de [Self-Review en la versión 7.0.0](https://github.com/Aperivue/medsci-skills/tree/912ef1f02f6f9e14f83f79f5502785d02df78b1c/skills/self-review), con [licencia MIT de Aperivue](LICENSE.txt). Las pruebas de desarrollo están en el proyecto original.
- [**Carlos Andrés Pinto Díaz**](https://github.com/CarlosPinto91) preparó la guía en español y el [ejemplo de Monteluz](../../ejemplos/investigacion/citas/self-review/) para EpiSkills.
