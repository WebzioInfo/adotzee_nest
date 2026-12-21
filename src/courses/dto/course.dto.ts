import { IsString, IsNotEmpty, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CourseCreateDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  type: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  stream: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  duration: string;
}

export class CourseUpdateDto extends CourseCreateDto {
  @ApiProperty()
  @IsNumber()
  id: number;
}
