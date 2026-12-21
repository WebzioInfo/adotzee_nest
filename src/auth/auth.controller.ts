import {
  Controller,
  Post,
  Get,
  Delete,
  Patch,
  Body,
  Param,
  ParseIntPipe,
  UseGuards,
  HttpStatus,
  Res,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import type { Response } from 'express';
import { AuthService } from './auth.service.js';
import { LoginDto, RegisterDto } from './dto/auth.dto.js';
import { JwtAuthGuard } from './guards/jwt-auth.guard.js';
import { RolesGuard } from './guards/roles.guard.js';
import { Roles } from './decorators/roles.decorator.js';

@ApiTags('Auth')
@Controller('api/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(@Body() dto: LoginDto, @Res() res: Response) {
    const result = await this.authService.login(dto);
    if (!result.success) {
      return res.status(HttpStatus.BAD_REQUEST).json(result);
    }
    return res.status(HttpStatus.OK).json(result);
  }

  @Post('register')
  async register(@Body() dto: RegisterDto, @Res() res: Response) {
    const result = await this.authService.register(dto);
    if (!result.success) {
      return res.status(HttpStatus.CONFLICT).json(result);
    }
    return res.status(HttpStatus.CREATED).json(result);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('Admin')
  @Get()
  async getUsers() {
    return this.authService.getUsers();
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('Admin')
  @Get(':id')
  async getUser(@Param('id', ParseIntPipe) id: number, @Res() res: Response) {
    const result = await this.authService.getUserById(id);
    if (!result.success) {
      return res.status(HttpStatus.NOT_FOUND).json(result);
    }
    return res.status(HttpStatus.OK).json(result);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('Admin')
  @Delete(':id')
  async deleteUser(@Param('id', ParseIntPipe) id: number, @Res() res: Response) {
    const result = await this.authService.deleteUser(id);
    if (!result.success) {
      return res.status(HttpStatus.NOT_FOUND).json(result);
    }
    return res.status(HttpStatus.OK).json(result);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('Admin')
  @Patch('toggle-block/:id')
  async toggleBlock(@Param('id', ParseIntPipe) id: number, @Res() res: Response) {
    const result = await this.authService.toggleBlockUser(id);
    if (!result.success) {
      return res.status(HttpStatus.NOT_FOUND).json(result);
    }
    return res.status(HttpStatus.OK).json(result);
  }
}
