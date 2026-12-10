import fs from "fs";
import { Tarea } from "./tarea";

const ARCHIVO = "tasks.json";

export function cargarTareas(): Tarea[] {
  if (!fs.existsSync(ARCHIVO)) {
    fs.writeFileSync(
      ARCHIVO,
      "[]",
      "utf-8"
    );
  }

  try {
    const contenido = fs.readFileSync(
      ARCHIVO,
      "utf-8"
    );

    const tareas = JSON.parse(contenido);

    return tareas.map((t: any) => ({
      ...t,
      creacion: new Date(t.creacion),
      vencimiento: t.vencimiento
        ? new Date(t.vencimiento)
        : undefined
    }));

  } catch (error) {

    console.log(
      "Error al cargar las tareas."
    );

    return [];
  }
}

export function guardarTareas(
  tareas: Tarea[]
): void {

  try {

    fs.writeFileSync(
      ARCHIVO,
      JSON.stringify(
        tareas,
        null,
        2
      ),
      "utf-8"
    );

  } catch (error) {

    console.log(
      "Error al guardar las tareas."
    );

  }
}