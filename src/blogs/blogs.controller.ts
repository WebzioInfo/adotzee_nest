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
  Res,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import type { Response } from 'express';
import { BlogsService } from './blogs.service.js';
import { BlogCreateDto, BlogUpdateDto, BlogQueryParametersDto } from './dto/blog.dto.js';
import { ApiResponse } from '../common/dto/api-response.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';

@ApiTags('Blogs')
@Controller('api/blogs')
export class BlogsController {
  constructor(private readonly blogService: BlogsService) {}

  @Get()
  async getPublishedBlogs(@Query() queryParameters: BlogQueryParametersDto) {
    queryParameters.status = 'Published';
    const result = await this.blogService.getAllAsync(queryParameters);
    return ApiResponse.successResponse(result, 'Published blogs retrieved successfully.');
  }

  @Get('featured')
  async getFeaturedBlogs(@Query('count') count?: number) {
    const result = await this.blogService.getFeaturedAsync(Number(count) || 6);
    return ApiResponse.successResponse(result, 'Featured blogs retrieved successfully.');
  }

  @Get('trending')
  async getTrendingBlogs(@Query('count') count?: number) {
    const result = await this.blogService.getTrendingAsync(Number(count) || 6);
    return ApiResponse.successResponse(result, 'Trending blogs retrieved successfully.');
  }

  @Get('categories')
  async getCategories() {
    const result = await this.blogService.getCategoriesAsync();
    return ApiResponse.successResponse(result, 'Categories retrieved successfully.');
  }

  @Get('slug/:slug')
  async getBlogBySlug(@Param('slug') slug: string, @Res() res: Response) {
    const result = await this.blogService.getBySlugAsync(slug);
    if (!result || result.status !== 'Published') {
      return res
        .status(HttpStatus.NOT_FOUND)
        .json(ApiResponse.failResponse('Blog post not found or unpublished.'));
    }
    return res
      .status(HttpStatus.OK)
      .json(ApiResponse.successResponse(result, 'Blog post retrieved successfully.'));
  }

  @Get('related/:slug')
  async getRelatedBlogs(@Param('slug') slug: string, @Query('count') count?: number) {
    const result = await this.blogService.getRelatedAsync(slug, Number(count) || 4);
    return ApiResponse.successResponse(result, 'Related blogs retrieved successfully.');
  }

  @Post(':id/like')
  async likeBlog(@Param('id', ParseIntPipe) id: number, @Res() res: Response) {
    const success = await this.blogService.incrementLikesAsync(id);
    if (!success) {
      return res.status(HttpStatus.NOT_FOUND).json(ApiResponse.failResponse('Blog post not found.'));
    }
    return res
      .status(HttpStatus.OK)
      .json(ApiResponse.successResponse('', 'Blog liked successfully.'));
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Get('admin')
  async getAllBlogsAdmin(@Query() queryParameters: BlogQueryParametersDto) {
    const result = await this.blogService.getAllAsync(queryParameters);
    return ApiResponse.successResponse(result, 'All blogs retrieved successfully.');
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Get('admin/:id')
  async getBlogAdmin(@Param('id', ParseIntPipe) id: number, @Res() res: Response) {
    const result = await this.blogService.getByIdAsync(id);
    if (!result) {
      return res.status(HttpStatus.NOT_FOUND).json(ApiResponse.failResponse('Blog post not found.'));
    }
    return res
      .status(HttpStatus.OK)
      .json(ApiResponse.successResponse(result, 'Blog post retrieved successfully.'));
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Post('admin')
  async createBlog(@Body() dto: BlogCreateDto) {
    const result = await this.blogService.createAsync(dto);
    return ApiResponse.successResponse(result, 'Blog post created successfully.');
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Put('admin/:id')
  async updateBlog(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: BlogUpdateDto,
    @Res() res: Response,
  ) {
    const result = await this.blogService.updateAsync(id, dto);
    if (!result) {
      return res.status(HttpStatus.NOT_FOUND).json(ApiResponse.failResponse('Blog post not found.'));
    }
    return res
      .status(HttpStatus.OK)
      .json(ApiResponse.successResponse(result, 'Blog post updated successfully.'));
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Delete('admin/:id')
  async deleteBlog(@Param('id', ParseIntPipe) id: number, @Res() res: Response) {
    const success = await this.blogService.deleteAsync(id);
    if (!success) {
      return res.status(HttpStatus.NOT_FOUND).json(ApiResponse.failResponse('Blog post not found.'));
    }
    return res
      .status(HttpStatus.OK)
      .json(ApiResponse.successResponse(true, 'Blog post deleted successfully.'));
  }
}
