import { IsOptional, IsInt, Min, IsString } from 'class-validator';
import { Type } from 'class-transformer';

export class PaginationParamsDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  pageNumber?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  pageSize?: number;

  @IsOptional()
  @IsString()
  search?: string;

  // PascalCase aliases for .NET API backward compatibility
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  PageNumber?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  PageSize?: number;

  @IsOptional()
  @IsString()
  Search?: string;
}

export function resolvePagination(params: PaginationParamsDto) {
  const pageNumber = params.pageNumber ?? params.PageNumber ?? 1;
  const pageSize = params.pageSize ?? params.PageSize ?? 10;
  const search = params.search ?? params.Search;
  return {
    pageNumber,
    pageSize,
    search,
    skip: (pageNumber - 1) * pageSize,
  };
}
