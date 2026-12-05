import { Router } from "express";

import {
  getChefByUsernameController,
  getFeaturedChefsController,
  getPublicChefsController,
} from "./chef.controller.js";

const router = Router();

router.get("/", getPublicChefsController);
router.get("/featured", getFeaturedChefsController);
router.get("/:username", getChefByUsernameController);

export default router;
