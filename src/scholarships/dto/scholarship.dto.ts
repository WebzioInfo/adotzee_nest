import { IsString, IsNotEmpty, IsOptional, IsEmail, IsUUID } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateScholarshipEnquiryDto {
  @ApiProperty()
  @IsUUID()
  @IsNotEmpty()
  scholarshipId: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  fullName: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  mobileNumber: string;

  @ApiProperty()
  @IsEmail()
  @IsNotEmpty()
  emailAddress: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  state: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  plusTwoPercentage: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  preferredCourse: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  preferredCollege?: string;
}
