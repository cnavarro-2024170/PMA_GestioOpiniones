// Middleware que exige que el usuario esté verificado
export const requireVerified = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: 'Usuario no autenticado',
      error: 'UNAUTHORIZED',
    });
  }

  if (!req.user.verified) {
    return res.status(403).json({
      success: false,
      message: 'Cuenta no verificada. Acceso denegado.',
      error: 'NOT_VERIFIED',
    });
  }

  next();
};
