import { Router } from "express";
import { deleteService, getService, getServices, postService, updateService } from "../controllers/servicio.js";
const router = Router();
router.get('/', getServices);
router.get('/:id', getService);
router.delete('/:id', deleteService);
router.post('/', postService);
router.put('/:id', updateService);
export default router;
//# sourceMappingURL=servicio.js.map