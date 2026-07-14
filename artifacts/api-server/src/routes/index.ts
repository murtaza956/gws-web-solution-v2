import { Router, type IRouter } from "express";
import healthRouter from "./health";
import storageRouter from "./storage";
import adminAuthRouter from "./adminAuth";
import portfolioRouter from "./portfolio";
import blogRouter from "./blog";
import newsRouter from "./news";
import videoTestimonialsRouter from "./videoTestimonials";
import testimonialsRouter from "./testimonials";
import contactRouter from "./contact";
import chatbotRouter from "./chatbot";

const router: IRouter = Router();

router.use(healthRouter);
router.use(storageRouter);
router.use(adminAuthRouter);
router.use(portfolioRouter);
router.use(blogRouter);
router.use(newsRouter);
router.use(videoTestimonialsRouter);
router.use(testimonialsRouter);
router.use(contactRouter);
router.use(chatbotRouter);

export default router;
