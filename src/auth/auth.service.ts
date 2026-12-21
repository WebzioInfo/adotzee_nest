import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { User } from './entities/user.entity.js';
import { LoginDto, RegisterDto, UserResponseDto } from './dto/auth.dto.js';
import { ApiResponse } from '../common/dto/api-response.dto.js';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
    private readonly jwtService: JwtService,
  ) {}

  async login(dto: LoginDto): Promise<ApiResponse<any>> {
    const user = await this.userRepo.findOne({
      where: { email: dto.email, isDeleted: false },
    });

    if (!user) {
      return ApiResponse.failResponse('Invalid email or password', 'INVALID_CREDENTIALS');
    }

    if (user.isBlocked) {
      return ApiResponse.failResponse('Your account has been blocked.', 'ACCOUNT_BLOCKED');
    }

    const isMatch = await bcrypt.compare(dto.password, user.password);
    if (!isMatch) {
      return ApiResponse.failResponse('Invalid email or password', 'INVALID_CREDENTIALS');
    }

    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };

    const token = this.jwtService.sign(payload);

    return ApiResponse.successResponse(
      {
        id: user.id,
        name: user.name,
        token,
        email: user.email,
        role: user.role,
      },
      'Login successful',
    );
  }

  async register(dto: RegisterDto): Promise<ApiResponse<UserResponseDto>> {
    const existing = await this.userRepo.findOne({
      where: { email: dto.email, isDeleted: false },
    });

    if (existing) {
      return ApiResponse.failResponse('Email already registered', 'EMAIL_EXISTS');
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);
    const user = this.userRepo.create({
      name: dto.name,
      email: dto.email,
      password: hashedPassword,
      role: 'User',
      isBlocked: false,
      isDeleted: false,
    });

    const saved = await this.userRepo.save(user);
    return ApiResponse.successResponse(this.toUserResponse(saved), 'User registered successfully');
  }

  async getUsers(): Promise<ApiResponse<UserResponseDto[]>> {
    const users = await this.userRepo.find({
      where: { isDeleted: false },
      order: { createdAt: 'DESC' },
    });
    return ApiResponse.successResponse(users.map((u) => this.toUserResponse(u)));
  }

  async getUserById(id: number): Promise<ApiResponse<UserResponseDto>> {
    const user = await this.userRepo.findOne({
      where: { id, isDeleted: false },
    });
    if (!user) {
      return ApiResponse.failResponse('User not found', 'NOT_FOUND');
    }
    return ApiResponse.successResponse(this.toUserResponse(user));
  }

  async deleteUser(id: number): Promise<ApiResponse<boolean>> {
    const user = await this.userRepo.findOne({
      where: { id, isDeleted: false },
    });
    if (!user) {
      return ApiResponse.failResponse('User not found', 'NOT_FOUND');
    }
    user.isDeleted = true;
    await this.userRepo.save(user);
    return ApiResponse.successResponse(true, 'User deleted successfully');
  }

  async toggleBlockUser(id: number): Promise<ApiResponse<UserResponseDto>> {
    const user = await this.userRepo.findOne({
      where: { id, isDeleted: false },
    });
    if (!user) {
      return ApiResponse.failResponse('User not found', 'NOT_FOUND');
    }
    user.isBlocked = !user.isBlocked;
    const saved = await this.userRepo.save(user);
    return ApiResponse.successResponse(
      this.toUserResponse(saved),
      `User ${saved.isBlocked ? 'blocked' : 'unblocked'} successfully`,
    );
  }

  private toUserResponse(user: User): UserResponseDto {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      isBlocked: user.isBlocked,
      createdAt: user.createdAt,
    };
  }
}
