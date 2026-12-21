import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(configService: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey:
        configService.get<string>('JWT_KEY') ||
        'THIS_IS_MY_SUPER_SECRET_KEY_123456789',
      issuer: configService.get<string>('JWT_ISSUER') || 'Adotzee',
      audience: configService.get<string>('JWT_AUDIENCE') || 'AdotzeeUsers',
    });
  }

  async validate(payload: any) {
    return {
      userId: payload.sub || payload.nameid,
      email: payload.email,
      role: payload.role,
    };
  }
}
