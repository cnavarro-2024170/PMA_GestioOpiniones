import { Router } from "express";
import * as controller from "./publication.controller.js";

const router = Router();

// Crear publicación (PÚBLICO)
router.post("/", controller.crear);

// Listar publicaciones
router.get("/", controller.listar);

// Obtener por ID
router.get("/:id", controller.obtener);

// Editar (valida autor)
router.put("/:id", controller.actualizar);

// Eliminar (valida autor)
router.delete("/:id", controller.eliminar);

export default router;

