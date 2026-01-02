
const roleAuth = (...userRoles) => {
    return (req, res, next) => {       
      if (!userRoles.includes(req.userRole)) {
        return res.status(403).json({ message: "You are not allowed here" });
      }
      next();
    };
  };

export default roleAuth;