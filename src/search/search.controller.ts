import { Controller, Get, Query, Res, HttpStatus } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { Response } from 'express';
import { SearchService } from './search.service.js';
import { ApiResponse } from '../common/dto/api-response.dto.js';

@ApiTags('Search')
@Controller('api/search')
export class SearchController {
  constructor(private readonly searchService: SearchService) {}

  @Get()
  async globalSearch(@Query('q') q: string, @Res() res: Response) {
    if (!q || !q.trim()) {
      return res
        .status(HttpStatus.BAD_REQUEST)
        .json(ApiResponse.failResponse("Query parameter 'q' is required."));
    }

    const result = await this.searchService.globalSearchAsync(q);
    if (!result.success) {
      return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json(result);
    }
    return res.status(HttpStatus.OK).json(result);
  }
}
