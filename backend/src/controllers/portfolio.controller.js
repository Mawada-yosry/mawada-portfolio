import { Portfolio } from '../models/portfolio.model.js';

export const getPortfolio = async (_request, response) => {
  const portfolio = await Portfolio.findOne();
  return response.json(portfolio?.content || {});
};

export const updatePortfolio = async (request, response) => {
  const portfolio = await Portfolio.findOneAndUpdate(
    {},
    { content: request.body },
    { new: true, upsert: true, runValidators: true }
  );

  return response.json(portfolio.content);
};
