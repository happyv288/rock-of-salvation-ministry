import express from "express";

import {
  getNextService,
  createService,
  updateNextService,
  deleteService,
} from "../controllers/service.controller";

const router = express.Router();

router.get("/", getNextService);

router.post("/", createService);

router.put("/", updateNextService);

router.delete("/:id", deleteService);

export default router;
