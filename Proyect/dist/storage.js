"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.cargarTareas = cargarTareas;
exports.guardarTareas = guardarTareas;
const fs_1 = __importDefault(require("fs"));
const ARCHIVO = "tasks.json";
function cargarTareas() {
    if (!fs_1.default.existsSync(ARCHIVO)) {
        fs_1.default.writeFileSync(ARCHIVO, "[]", "utf-8");
    }
    try {
        const contenido = fs_1.default.readFileSync(ARCHIVO, "utf-8");
        const tareas = JSON.parse(contenido);
        return tareas.map((t) => ({
            ...t,
            creacion: new Date(t.creacion),
            vencimiento: t.vencimiento
                ? new Date(t.vencimiento)
                : undefined
        }));
    }
    catch (error) {
        console.log("Error al cargar las tareas.");
        return [];
    }
}
function guardarTareas(tareas) {
    try {
        fs_1.default.writeFileSync(ARCHIVO, JSON.stringify(tareas, null, 2), "utf-8");
    }
    catch (error) {
        console.log("Error al guardar las tareas.");
    }
}
