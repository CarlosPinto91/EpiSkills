[← Volver a EpiSkills](../)

# Actualizaciones automáticas de EpiSkills

## Activar

Abre una terminal en la carpeta del proyecto donde quieres recibir las skills. Necesitas [Node.js 20 o posterior](https://nodejs.org/es/download), [Git](https://git-scm.com/downloads) y conexión a GitHub.

```bash
npx CarlosPinto91/EpiSkills
```

Si npm pide confirmación, acepta la instalación del paquete. Elige **1** para Codex, **2** para Claude Code o **3** para ambos. Pulsa Enter sin elegir para cancelar. También puedes añadir `codex`, `claude` o `ambos` al final del comando para saltarte el menú.

El comando instala todas las skills y programa una revisión **cada jueves a las 11:00 a. m.**, hora local. Actívalo una vez por proyecto y por equipo. Si cambias de herramienta, se conservan las copias de la anterior.

**Si ya tenías actualizaciones diarias**, vuelve a ejecutar el comando una vez en el mismo proyecto y elige tu herramienta. EpiSkills sustituirá la tarea diaria por la semanal y conservará tus cambios locales.

| Herramienta | Carpeta dentro del proyecto |
| --- | --- |
| Codex | `.agents/skills/` |
| Claude Code | `.claude/skills/` |

La actualización funciona aunque las aplicaciones estén cerradas. Para usar una skill recién descargada, abre una sesión nueva en el proyecto. Claude en la web requiere una instalación manual.

## Consultar el estado

Ejecuta los siguientes comandos desde la misma carpeta del proyecto. Este muestra las herramientas elegidas, el identificador de la tarea y el resultado de la última revisión, incluidos los errores y los archivos que se conservaron.

```bash
npx CarlosPinto91/EpiSkills estado
```

## Buscar novedades ahora

Puedes adelantar la revisión sin cambiar la hora de las siguientes.

```bash
npx CarlosPinto91/EpiSkills actualizar
```

## Desactivar

```bash
npx CarlosPinto91/EpiSkills desactivar
```

El comando quita la tarea programada y conserva las skills instaladas. Si vas a mover el proyecto o a cambiar la ruta de Node.js, desactiva las actualizaciones antes del cambio y vuelve a activarlas después.

## Qué se actualiza

Activa esta opción solo si confías en el contenido que se publique en [`skills/` de la rama principal](../skills/). Cada revisión incorpora las skills nuevas y las versiones actualizadas, incluidos los archivos de apoyo y los scripts que contengan. El actualizador copia estos archivos sin ejecutar los scripts. El programa que realiza la revisión queda fijado en la versión que instalaste.

- **Cambios locales.** Si editaste una copia, se conserva. El comando `estado` te indica qué skill revisar. También se conservan las skills retiradas del catálogo y las que `skills-lock.json` identifica como procedentes de otro repositorio.
- **Archivos del proyecto.** El actualizador consulta `skills-lock.json` si existe y guarda su propio registro en `~/.episkills/EpiSkills-…/`. No modifica el archivo de instalación manual. Las descargas se verifican antes de sustituir una copia.
- **Publicación.** Cada carpeta `skills/<nombre>/` debe incluir un `SKILL.md` con el mismo `name`. El límite por skill es de 32 MiB. Usa archivos normales y evita enlaces simbólicos, archivos ocultos y nombres reservados de Windows.

## Si no llegan las novedades

La tarea se ejecuta con tu cuenta de usuario. Necesita una sesión disponible, conexión a internet y acceso de escritura al proyecto. Si el equipo está apagado o sin conexión, puedes usar `actualizar` al volver o esperar la siguiente revisión.

El comando `estado` lee la configuración local. Si la fecha de la última revisión no cambia, busca el identificador que muestra en el Programador de tareas de Windows, en `~/Library/LaunchAgents/` de macOS o en los temporizadores de `systemd --user` de Linux. Si la tarea se eliminó, desactiva las actualizaciones y vuelve a ejecutar el comando de instalación.
