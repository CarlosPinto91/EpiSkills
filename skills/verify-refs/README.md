[EpiSkills](../../) / [Investigación clínica y epidemiológica](../../ejemplos/investigacion/) / [Verificación de citas y datos](../../ejemplos/investigacion/citas/)

# Verify Refs

Una skill de [Yoojin Nam](https://github.com/Yoojin-nam) para comprobar si las referencias de un manuscrito corresponden a los artículos citados. Consulta PubMed, Crossref y OpenAlex. Su módulo **Claim Fidelity** relaciona las afirmaciones del texto con las referencias y la evidencia disponible.

**[Probarla con la bibliografía del informe de Monteluz](../../ejemplos/investigacion/citas/verify-refs/)** · [Ver el ejercicio completo](../../ejemplos/investigacion/citas/ejemplo/) · [Leer las instrucciones originales](SKILL.md)

## Cómo leer los resultados del informe

| Comprobación | Qué significa el resultado |
| --- | --- |
| Referencia bibliográfica | El estado `OK` indica que el artículo coincide con la [referencia del informe](../../ejemplos/investigacion/citas/referencias.bib). |
| Afirmación vinculada | Claim Fidelity relacionó el [párrafo del borrador](../../ejemplos/investigacion/citas/informe.md) con el artículo. |
| Cifra pendiente | El estado `not_assessed` dejó abierta la pregunta de a qué grupo correspondía el 71 %. |

Para aclararlo, abrí la [tabla 2 del artículo](https://pmc.ncbi.nlm.nih.gov/articles/PMC1370926/#T2). Si una referencia queda sin verificar, comprueba en qué bases se buscó y si respondieron a la consulta.

## Instalación

Para instalar solo Verify Refs, abre la carpeta del proyecto en Codex o Claude Code y pídele que ejecute este comando. Necesitas Node.js 20 o posterior y Git.

~~~bash
npx CarlosPinto91/EpiSkills instalar verify-refs
~~~

Abre una sesión nueva en el proyecto. Esta instalación prepara las dos aplicaciones sin activar actualizaciones automáticas. Los scripts del ejercicio usan Python 3.10 o posterior.

[Instalar juntas las tres skills de verificación](../../ejemplos/investigacion/citas/#instalar-las-tres-skills) · [Descargar Verify Refs en ZIP](../../descargas/verify-refs.zip?raw=true)

## Autoría y licencia

- [**Yoojin Nam**](https://github.com/Aperivue/medsci-skills/blob/912ef1f02f6f9e14f83f79f5502785d02df78b1c/CONTRIBUTORS.md#maintainer) creó y mantiene MedSci Skills. EpiSkills conserva las instrucciones, el código y los recursos de [Verify Refs en la versión 7.0.0](https://github.com/Aperivue/medsci-skills/tree/912ef1f02f6f9e14f83f79f5502785d02df78b1c/skills/verify-refs), con [licencia MIT de Aperivue](LICENSE.txt). Las pruebas de desarrollo están en el proyecto original.
- [**Carlos Andrés Pinto Díaz**](https://github.com/CarlosPinto91) preparó la guía en español y el [ejemplo de Monteluz](../../ejemplos/investigacion/citas/verify-refs/) para EpiSkills.
