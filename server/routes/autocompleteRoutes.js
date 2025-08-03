import express from "express";
import {
  getJobTitleSuggestions,
  getCompanySuggestions,
  getRoleSuggestions
} from "../controllers/autocomplete.controller.js";

const router = express.Router();

router.get("/job_titles", getJobTitleSuggestions);
router.get("/companies", getCompanySuggestions);
router.get("/roles", getRoleSuggestions);

export default router;
