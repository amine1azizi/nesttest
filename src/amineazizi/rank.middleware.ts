import { Injectable, NestMiddleware, BadRequestException } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class RankMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const { Rank } = req.body;
    
    // Check if Rank exists and is 1, 2, or 3
    if (Rank && ![1, 2, 3].includes(Number(Rank))) {
      throw new BadRequestException('Rank must be one of the following values: 1, 2, or 3');
    }
    
    next();
  }
}