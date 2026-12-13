import { Router } from "express";

import {
  getChefByUsernameController,
  getFeaturedChefsController,
  getPublicChefsController,
} from "./chef.controller.js";
import { recordChefProfileViewController } from "./chefAnalytics.controller.js";

const router = Router();

router.get("/", getPublicChefsController);
router.get("/featured", getFeaturedChefsController);
router.post("/:username/profile-view", recordChefProfileViewController);
router.get("/:username", getChefByUsernameController);

export default router;
