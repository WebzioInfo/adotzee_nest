import { Controller, Post, Body, Res, HttpStatus } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { Response } from 'express';
import { RecommendationsService } from './recommendations.service.js';
import { RecommendationRequestDto } from './dto/recommendation.dto.js';
import { ApiResponse } from '../common/dto/api-response.dto.js';

@ApiTags('Recommendations')
@Controller('api/recommendations')
export class RecommendationsController {
  constructor(private readonly recommendationService: RecommendationsService) {}

  @Post()
  async getRecommendations(
    @Body() request: RecommendationRequestDto,
    @Res() res: Response,
  ) {
    if (!request.interests || !request.interests.trim()) {
      return res
        .status(HttpStatus.BAD_REQUEST)
        .json(ApiResponse.failResponse('Interests must be provided for recommendations.'));
    }

    const result = await this.recommendationService.getRecommendationsAsync(request);
    if (!result.success) {
      return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json(result);
    }
    return res.status(HttpStatus.OK).json(result);
  }
}
