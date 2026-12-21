import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  ParseIntPipe,
  UseGuards,
  Req,
  Res,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import type { Request, Response } from 'express';
import { ReviewsService } from './reviews.service.js';
import {
  CreateReviewDto,
  UpdateReviewDto,
  ReviewQueryParametersDto,
} from './dto/review.dto.js';
import { ApiResponse } from '../common/dto/api-response.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';

@ApiTags('Reviews')
@Controller('api/reviews')
export class ReviewsController {
  constructor(private readonly reviewService: ReviewsService) {}

  @Post()
  async submitReview(@Body() createDto: CreateReviewDto, @Req() req: Request) {
    const ipAddress = req.ip;
    const userAgent = req.headers['user-agent'] || '';
    const result = await this.reviewService.createAsync(createDto, ipAddress, userAgent);
    return ApiResponse.successResponse(
      result,
      'Review submitted successfully and is pending approval.',
    );
  }

  @Get('featured')
  async getFeaturedReviews() {
    const result = await this.reviewService.getFeaturedAsync();
    return ApiResponse.successResponse(result, 'Featured reviews retrieved successfully.');
  }

  @Get()
  async getApprovedReviews(@Query() queryParameters: ReviewQueryParametersDto) {
    queryParameters.status = 'Approved';
    const result = await this.reviewService.getAllAsync(queryParameters);
    return ApiResponse.successResponse(result, 'Approved reviews retrieved successfully.');
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Get('admin')
  async getAllReviewsAdmin(@Query() queryParameters: ReviewQueryParametersDto) {
    const result = await this.reviewService.getAllAsync(queryParameters);
    return ApiResponse.successResponse(result, 'Reviews retrieved successfully.');
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Get('admin/:id')
  async getReviewAdmin(@Param('id', ParseIntPipe) id: number, @Res() res: Response) {
    const result = await this.reviewService.getByIdAsync(id);
    if (!result) {
      return res.status(HttpStatus.NOT_FOUND).json(ApiResponse.failResponse('Review not found.'));
    }
    return res
      .status(HttpStatus.OK)
      .json(ApiResponse.successResponse(result, 'Review retrieved successfully.'));
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Put('admin/:id/status')
  async updateReviewStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: UpdateReviewDto,
    @Req() req: any,
    @Res() res: Response,
  ) {
    const approvedBy = req.user?.email || 'Admin';
    const result = await this.reviewService.updateStatusAsync(id, updateDto, approvedBy);
    if (!result) {
      return res.status(HttpStatus.NOT_FOUND).json(ApiResponse.failResponse('Review not found.'));
    }
    return res
      .status(HttpStatus.OK)
      .json(ApiResponse.successResponse(result, 'Review status updated successfully.'));
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Put('admin/:id/feature')
  async toggleReviewFeature(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: { featured?: boolean } | boolean,
    @Res() res: Response,
  ) {
    const featured = typeof body === 'boolean' ? body : Boolean(body?.featured);
    const result = await this.reviewService.toggleFeatureAsync(id, featured);
    if (!result) {
      return res.status(HttpStatus.NOT_FOUND).json(ApiResponse.failResponse('Review not found.'));
    }
    return res
      .status(HttpStatus.OK)
      .json(ApiResponse.successResponse(result, 'Review feature status updated successfully.'));
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Delete('admin/:id')
  async deleteReview(@Param('id', ParseIntPipe) id: number, @Res() res: Response) {
    const success = await this.reviewService.deleteAsync(id);
    if (!success) {
      return res.status(HttpStatus.NOT_FOUND).json(ApiResponse.failResponse('Review not found.'));
    }
    return res
      .status(HttpStatus.OK)
      .json(ApiResponse.successResponse(true, 'Review deleted successfully.'));
  }
}
