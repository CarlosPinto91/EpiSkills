# Edición de EpiSkills

Al crear o modificar la descripción de una skill o de un grupo de skills, sigue la [plantilla de la ficha](CONTRIBUTING.md#plantilla-de-la-ficha). Usa como modelos [Roast My Chart](skills/roast-my-chart/), [Academic Course Creator](skills/academic-course-creator/) y [Verificación de citas y datos](ejemplos/investigacion/citas/).

Abre con el nombre, la autoría original verificada y la función de la herramienta. Enlaza el ejemplo de EpiSkills y las instrucciones originales. Incluye la tabla de uso, la prueba, la instalación y los créditos en ese orden. Distingue a quien creó la herramienta de quien preparó el ejemplo. Conserva los archivos originales y sus licencias.

El nombre de la skill o grupo abre su descripción. **Probar** abre una página propia con la demostración visible, el archivo de entrada, la instrucción y el resultado verificable. Para un grupo usa `ejemplo/README.md` dentro de la subcategoría, como en [Monteluz](ejemplos/investigacion/citas/ejemplo/).

Si cambias el catálogo, actualiza los índices con `node .github/catalogo-readme.mjs`. Comprueba los enlaces y ejecuta `node --test .github/catalogo.test.mjs .github/iconos.test.mjs` desde la raíz, con las dependencias de `.github/` instaladas.
