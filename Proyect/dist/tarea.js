"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GestorTareas = void 0;
const readline_sync_1 = __importDefault(require("readline-sync"));
const storage_1 = require("./storage");
class GestorTareas {
    constructor() {
        this.tareas = (0, storage_1.cargarTareas)();
        this.contador =
            this.tareas.length > 0
                ? Math.max(...this.tareas.map(tarea => tarea.id)) + 1
                : 1;
    }
    guardar() {
        (0, storage_1.guardarTareas)(this.tareas);
    }
    filtrarPorEstado(estado) {
        return this.tareas.filter(tarea => tarea.estado === estado);
    }
    // === Listados ===
    verTodas() {
        this.listar(this.tareas, "Todas las tareas");
    }
    verPendientes() {
        this.listar(this.filtrarPorEstado("pendiente"), "Tareas pendientes");
    }
    verEnCurso() {
        this.listar(this.filtrarPorEstado("en curso"), "Tareas en curso");
    }
    verTerminadas() {
        this.listar(this.filtrarPorEstado("terminada"), "Tareas terminadas");
    }
    // === Listar ===
    listar(lista, titulo) {
        if (lista.length === 0) {
            console.log(`No hay ${titulo.toLowerCase()}.`);
            return;
        }
        console.log(`=== ${titulo} ===`);
        lista.forEach(t => console.log(`${t.id}: ${t.descripcion}`));
        let id;
        do {
            id = Number(readline_sync_1.default.question("Desea ver los detalles de alguna? Introduzca el numero o 0 para volver: "));
            if (id === 0) {
                console.log("Volviendo al menu anterior..");
                break;
            }
            const tarea = lista.find(t => t.id === id);
            if (tarea) {
                this.mostrarDetalles(tarea);
            }
            else {
                console.log("Numero invalido. Intente de nuevo.");
            }
        } while (id !== 0);
    }
    // === Mostrar detalles ===
    mostrarDetalles(tarea) {
        console.log("\n=== Detalles de Tarea ===");
        console.log(`Esta es la tarea que elegiste: ${tarea.descripcion}`);
        console.log(`Estado: ${tarea.estado}`);
        console.log(`Creación: ${tarea.creacion.toLocaleString()}`);
        console.log(`Vencimiento: ${tarea.vencimiento
            ? tarea.vencimiento.toLocaleDateString()
            : "No definido"}`);
        const opcion = readline_sync_1.default.question("Desea editarla? Presione E, o presione 0 para volver: ");
        if (opcion.toLowerCase() === "e") {
            this.editarTarea(tarea);
        }
        else {
            console.log("Volviendo al menu anterior...");
        }
    }
    // === Editar tarea ===
    editarTarea(tarea) {
        console.log("\n=== Menu de edicion ===");
        console.log("1: Cambiar descripcion");
        console.log("2: Cambiar estado");
        console.log("3: Cambiar vencimiento");
        console.log("0: Volver");
        const opcion = Number(readline_sync_1.default.question("Elija una opcion: "));
        switch (opcion) {
            case 1: {
                const nuevaDescripcion = readline_sync_1.default.question("Nueva descripcion: ");
                this.tareas =
                    this.tareas.map(t => t.id === tarea.id
                        ? {
                            ...t,
                            descripcion: nuevaDescripcion
                        }
                        : t);
                this.guardar();
                console.log("Descripcion actualizada.");
                break;
            }
            case 2: {
                console.log("Seleccione el nuevo estado:");
                console.log("1: Pendiente");
                console.log("2: En curso");
                console.log("3: Terminada");
                const estadoOpcion = Number(readline_sync_1.default.question("Elija una opcion: "));
                let nuevoEstado;
                if (estadoOpcion === 1) {
                    nuevoEstado = "pendiente";
                }
                else if (estadoOpcion === 2) {
                    nuevoEstado = "en curso";
                }
                else if (estadoOpcion === 3) {
                    nuevoEstado = "terminada";
                }
                if (nuevoEstado) {
                    this.tareas =
                        this.tareas.map(t => t.id === tarea.id
                            ? {
                                ...t,
                                estado: nuevoEstado
                            }
                            : t);
                    this.guardar();
                    console.log("Estado actualizado.");
                }
                else {
                    console.log("Opcion invalida.");
                }
                break;
            }
            case 3: {
                const fecha = readline_sync_1.default.question("Ingrese nueva fecha de vencimiento (YYYY-MM-DD): ");
                const nuevoVencimiento = new Date(fecha);
                this.tareas =
                    this.tareas.map(t => t.id === tarea.id
                        ? {
                            ...t,
                            vencimiento: nuevoVencimiento
                        }
                        : t);
                this.guardar();
                console.log("Vencimiento actualizado.");
                break;
            }
            case 0:
                console.log("Volviendo...");
                break;
            default:
                console.log("Opcion invalida.");
        }
    }
    // === Buscar tarea ===
    buscarTareaPorTexto(texto) {
        const resultados = this.tareas.filter(t => t.descripcion
            .toLowerCase()
            .includes(texto.toLowerCase()));
        if (resultados.length > 0) {
            resultados.forEach(t => console.log(`${t.id} - ${t.descripcion} [${t.estado}]`));
        }
        else {
            console.log("No se encontraron tareas.");
        }
    }
    // === Agregar tarea ===
    agregarTarea(descripcion) {
        const nueva = {
            id: this.contador++,
            descripcion,
            estado: "pendiente",
            creacion: new Date()
        };
        this.tareas = [
            ...this.tareas,
            nueva
        ];
        this.guardar();
        console.log("Tarea agregada:", nueva);
    }
    // Eiminar Tarea ===
    eliminarTarea(id) {
        const cantidadAntes = this.tareas.length;
        this.tareas =
            this.tareas.filter(tarea => tarea.id !== id);
        if (this.tareas.length <
            cantidadAntes) {
            this.guardar();
            console.log("Tarea eliminada.");
        }
        else {
            console.log("No existe una tarea con ese ID.");
        }
    }
    // === Estadísticas (reduce) ===
    totalTareas() {
        return this.tareas.length;
    }
    cantidadPendientes() {
        return this.tareas.filter(tarea => tarea.estado === "pendiente").length;
    }
    cantidadEnCurso() {
        return this.tareas.filter(tarea => tarea.estado === "en curso").length;
    }
    cantidadTerminadas() {
        return this.tareas.reduce((acum, tarea) => tarea.estado === "terminada"
            ? acum + 1
            : acum, 0);
    }
    mostrarEstadisticas() {
        console.log("\n=== ESTADISTICAS ===");
        console.log(`Total de tareas: ${this.totalTareas()}`);
        console.log(`Pendientes: ${this.cantidadPendientes()}`);
        console.log(`En curso: ${this.cantidadEnCurso()}`);
        console.log(`Terminadas: ${this.cantidadTerminadas()}`);
    }
}
exports.GestorTareas = GestorTareas;
