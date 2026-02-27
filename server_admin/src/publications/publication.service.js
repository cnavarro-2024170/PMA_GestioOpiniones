import Publicacion from "./publication.model.js";

export const crear = async (req, res, next) => {
    try {
        const { titulo, categoria, texto, autor } = req.body;

        if (!titulo || !categoria || !texto || !autor) {
            return res.status(400).json({
                success: false,
                message: "Todos los campos son obligatorios"
            });
        }

        const publicacion = await Publicacion.create({
            titulo,
            categoria,
            texto,
            autor
        });

        res.status(201).json({
            success: true,
            data: publicacion
        });
    } catch (error) {
        next(error);
    }
};

export const listar = async (req, res, next) => {
    try {
        const publicaciones = await Publicacion.find({ deleted: false });
        res.json({
            success: true,
            data: publicaciones
        });
    } catch (error) {
        next(error);
    }
};

export const obtener = async (req, res, next) => {
    try {
        const publicacion = await Publicacion.findById(req.params.id);

        if (!publicacion || publicacion.deleted) {
            return res.status(404).json({
                success: false,
                message: "Publicación no encontrada"
            });
        }

        res.json({
            success: true,
            data: publicacion
        });
    } catch (error) {
        next(error);
    }
};

export const editar = async (req, res, next) => {
    try {
        const { autor } = req.body;
        const publicacion = await Publicacion.findById(req.params.id);

        if (!publicacion || publicacion.deleted) {
            return res.status(404).json({
                success: false,
                message: "Publicación no encontrada"
            });
        }

        if (publicacion.autor !== autor) {
            return res.status(403).json({
                success: false,
                message: "No eres el autor de esta publicación"
            });
        }

        const { titulo, categoria, texto } = req.body;

        if (titulo) publicacion.titulo = titulo;
        if (categoria) publicacion.categoria = categoria;
        if (texto) publicacion.texto = texto;

        await publicacion.save();

        res.json({
            success: true,
            data: publicacion
        });
    } catch (error) {
        next(error);
    }
};

export const eliminar = async (req, res, next) => {
    try {
        const { autor } = req.body;
        const publicacion = await Publicacion.findById(req.params.id);

        if (!publicacion || publicacion.deleted) {
            return res.status(404).json({
                success: false,
                message: "Publicación no encontrada"
            });
        }

        if (publicacion.autor !== autor) {
            return res.status(403).json({
                success: false,
                message: "No eres el autor de esta publicación"
            });
        }

        publicacion.deleted = true;
        await publicacion.save();

        res.json({
            success: true,
            message: "Publicación eliminada"
        });
    } catch (error) {
        next(error);
    }
};