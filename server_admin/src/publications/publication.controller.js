import * as service from "./publication.service.js"

export const crear = async (req, res) => {
    try {
        const publicacion = await service.crearPublicacion(req.body)
        res.status(201).json(publicacion)
    } catch (error) {
        res.status(500).json({ message: "Error al crear publicación" })
    }
}

export const listar = async (req, res) => {
    const publicaciones = await service.listarPublicaciones()
    res.json(publicaciones)
}

export const obtener = async (req, res) => {
    const publicacion = await service.obtenerPorId(req.params.id)

    if (!publicacion)
        return res.status(404).json({ message: "No encontrada" })

    res.json(publicacion)
}

export const actualizar = async (req, res) => {
    const publicacion = await service.obtenerPorId(req.params.id)

    if (!publicacion)
        return res.status(404).json({ message: "No encontrada" })

    // Solo el autor puede editar
    if (publicacion.autor !== req.body.autor)
        return res.status(403).json({ message: "No autorizado" })

    const updated = await service.actualizarPublicacion(req.params.id, req.body)
    res.json(updated)
}

export const eliminar = async (req, res) => {
    const publicacion = await service.obtenerPorId(req.params.id)

    if (!publicacion)
        return res.status(404).json({ message: "No encontrada" })

    // Solo el autor puede eliminar
    if (publicacion.autor !== req.body.autor)
        return res.status(403).json({ message: "No autorizado" })

    await service.eliminarPublicacion(req.params.id)
    res.json({ message: "Eliminada correctamente" })
}