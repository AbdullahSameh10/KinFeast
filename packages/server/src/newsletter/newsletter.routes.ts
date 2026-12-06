import { Router } from "express";

import { subscribeController } from "./newsletter.controller.js";

const router = Router();

router.post("/subscribe", subscribeController);

export default router;
