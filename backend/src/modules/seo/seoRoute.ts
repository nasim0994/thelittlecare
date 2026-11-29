import express from "express";
const Router = express.Router();
import {
  createSeo,
  getSeo,
  updateSeo,
  getSeoOgController,
} from "./seoController";
import { seoValidation, updateSeoValidation } from "./seoValidation";
import verifyValidate from "../../middlewares/verifyValidate";
import { verifyPermission } from "../../middlewares/verifyPermission";

Router.post(
  "/add",
  verifyPermission("seo", "create"),
  verifyValidate(seoValidation),
  createSeo,
);
Router.get("/", getSeo);
Router.get("/og", getSeoOgController);
Router.patch(
  "/update/:id",
  verifyPermission("seo", "update"),
  verifyValidate(updateSeoValidation),
  updateSeo,
);

export const seoRoute = Router;
