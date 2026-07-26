import { Router } from 'express';
import { getPortfolio, updatePortfolio } from '../controllers/portfolio.controller.js';
import { protect } from '../middleware/auth.middleware.js';

export const portfolioRouter = Router();
portfolioRouter.get('/', getPortfolio);
portfolioRouter.put('/', protect, updatePortfolio);
