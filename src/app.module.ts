import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthModule } from './auth/auth.module.js';
import { CollegesModule } from './colleges/colleges.module.js';
import { CoursesModule } from './courses/courses.module.js';
import { AddonsModule } from './addons/addons.module.js';
import { LeadsModule } from './leads/leads.module.js';
import { ReviewsModule } from './reviews/reviews.module.js';
import { BlogsModule } from './blogs/blogs.module.js';
import { ScholarshipsModule } from './scholarships/scholarships.module.js';
import { RecommendationsModule } from './recommendations/recommendations.module.js';
import { SearchModule } from './search/search.module.js';
import { EmailModule } from './email/email.module.js';
import { HealthController } from './health/health.controller.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ThrottlerModule.forRoot([
      {
        ttl: 60000,
        limit: 100,
      },
    ]),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'mssql',
        host: configService.get<string>('DB_HOST', 'db24016.public.databaseasp.net'),
        port: Number(configService.get<string>('DB_PORT', '1433')),
        username: configService.get<string>('DB_USER', 'db24016'),
        password: configService.get<string>('DB_PASSWORD', 'Adotzee2026'),
        database: configService.get<string>('DB_NAME', 'db24016'),
        autoLoadEntities: true,
        synchronize: false,
        options: {
          encrypt: true,
          trustServerCertificate: true,
        },
      }),
    }),
    EmailModule,
    AuthModule,
    CollegesModule,
    CoursesModule,
    AddonsModule,
    LeadsModule,
    ReviewsModule,
    BlogsModule,
    ScholarshipsModule,
    RecommendationsModule,
    SearchModule,
  ],
  controllers: [AppController, HealthController],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}
