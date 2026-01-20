import * as readline from "readline";

interface IEstudiante {
  id: number;
  nombre: string;
  edad: number;
  carrera: string;
  activo: boolean;
  promedio: number;
}

interface IResultado<T> {
  ok: boolean;
  mensaje: string;
  data?: T;
}

class Estudiante implements IEstudiante {
  id: number;
  nombre: string;
  edad: number;
  carrera: string;
  activo: boolean;
  promedio: number;

  constructor(id: number, nombre: string, edad: number, carrera: string, promedio: number) {
    this.id = id;
    this.nombre = nombre;
    this.edad = edad;
    this.carrera = carrera;
    this.promedio = promedio;
    this.activo = true;
  }
}

class SistemaEstudiantes {
  private estudiantes: Estudiante[] = [];

  agregar(est: Estudiante): IResultado<Estudiante> {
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

  listar(): Estudiante[] {
    return this.estudiantes;
  }

  buscarPorId(id: number): IResultado<Estudiante> {
    const estudiante = this.estudiantes.find(e => e.id === id);
    if (estudiante) {
      return { ok: true, mensaje: "Estudiante encontrado", data: estudiante };
    }
    return { ok: false, mensaje: "Estudiante no encontrado" };
  }

  buscarPorNombre(nombre: string): IResultado<Estudiante> {
    const estudiante = this.estudiantes.find(
      e => e.nombre.toLowerCase() === nombre.toLowerCase()
    );

    if (estudiante) {
      return { ok: true, mensaje: "Estudiante encontrado", data: estudiante };
    }

    return { ok: false, mensaje: "Estudiante no encontrado" };
  }

  promedioGeneral(): number {
    if (this.estudiantes.length === 0) return 0;

    const suma = this.estudiantes.reduce((acc, e) => acc + e.promedio, 0);
    return suma / this.estudiantes.length;
  }
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function mostrarMenu(sistema: SistemaEstudiantes): void {
  console.log("\n--- MENU DEL SISTEMA ---");
  console.log("1. Listar estudiantes");
  console.log("2. Buscar por ID");
  console.log("3. Buscar por nombre");
  console.log("4. Promedio general");
  console.log("5. Salir");

  rl.question("Seleccione una opcion: ", (opcion: string) => {
    switch (opcion) {
      case "1":
        console.log(sistema.listar());
        mostrarMenu(sistema);
        break;

      case "2":
        rl.question("Ingrese el ID: ", (id: string) => {
          const resultado = sistema.buscarPorId(Number(id));
          console.log(resultado.ok ? resultado.data : resultado.mensaje);
          mostrarMenu(sistema);
        });
        break;

      case "3":
        rl.question("Ingrese el nombre: ", (nombre: string) => {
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
