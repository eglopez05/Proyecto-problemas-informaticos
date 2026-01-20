"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const readline = __importStar(require("readline"));
class Estudiante {
    constructor(id, nombre, edad, carrera, promedio) {
        this.id = id;
        this.nombre = nombre;
        this.edad = edad;
        this.carrera = carrera;
        this.promedio = promedio;
        this.activo = true;
    }
}
class SistemaEstudiantes {
    constructor() {
        this.estudiantes = [];
    }
    agregar(est) {
        if (this.estudiantes.some(e => e.id === est.id)) {
            return { ok: false, mensaje: "ID repetido" };
        }
        if (est.edad < 15 || est.edad > 80) {
            return { ok: false, mensaje: "Edad no válida" };
        }
        if (est.promedio < 0 || est.promedio > 10) {
            return { ok: false, mensaje: "Promedio no válido" };
        }
        this.estudiantes.push(est);
        return { ok: true, mensaje: "Estudiante agregado", data: est };
    }
    listar() {
        return this.estudiantes;
    }
    buscarPorId(id) {
        const estudiante = this.estudiantes.find(e => e.id === id);
        if (estudiante) {
            return { ok: true, mensaje: "Estudiante encontrado", data: estudiante };
        }
        return { ok: false, mensaje: "Estudiante no encontrado" };
    }
    buscarPorNombre(nombre) {
        const estudiante = this.estudiantes.find(e => e.nombre.toLowerCase() === nombre.toLowerCase());
        if (estudiante) {
            return { ok: true, mensaje: "Estudiante encontrado", data: estudiante };
        }
        return { ok: false, mensaje: "Estudiante no encontrado" };
    }
    promedioGeneral() {
        if (this.estudiantes.length === 0)
            return 0;
        const suma = this.estudiantes.reduce((acc, e) => acc + e.promedio, 0);
        return suma / this.estudiantes.length;
    }
}
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
function mostrarMenu(sistema) {
    console.log("\n--- MENU DEL SISTEMA ---");
    console.log("1. Listar estudiantes");
    console.log("2. Buscar por ID");
    console.log("3. Buscar por nombre");
    console.log("4. Promedio general");
    console.log("5. Salir");
    rl.question("Seleccione una opcion: ", (opcion) => {
        switch (opcion) {
            case "1":
                console.log(sistema.listar());
                mostrarMenu(sistema);
                break;
            case "2":
                rl.question("Ingrese el ID: ", (id) => {
                    const resultado = sistema.buscarPorId(Number(id));
                    console.log(resultado.ok ? resultado.data : resultado.mensaje);
                    mostrarMenu(sistema);
                });
                break;
            case "3":
                rl.question("Ingrese el nombre: ", (nombre) => {
                    const resultado = sistema.buscarPorNombre(nombre);
                    console.log(resultado.ok ? resultado.data : resultado.mensaje);
                    mostrarMenu(sistema);
                });
                break;
            case "4":
                console.log("Promedio general:", sistema.promedioGeneral());
                mostrarMenu(sistema);
                break;
            case "5":
                console.log("Saliendo del sistema...");
                rl.close();
                break;
            default:
                console.log("Opcion invalida");
                mostrarMenu(sistema);
        }
    });
}
const sistema = new SistemaEstudiantes();
sistema.agregar(new Estudiante(1, "Jhon", 20, "Sistemas", 8.5));
sistema.agregar(new Estudiante(2, "Erick", 22, "Derecho", 7.8));
sistema.agregar(new Estudiante(3, "Danilo", 19, "Medicina", 9.2));
mostrarMenu(sistema);
