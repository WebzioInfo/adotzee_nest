import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AddonCourse } from './entities/addon-course.entity.js';
import { AddonCollege } from './entities/addon-college.entity.js';
import { AddonsService } from './addons.service.js';
import { AddonsController } from './addons.controller.js';

@Module({
  imports: [TypeOrmModule.forFeature([AddonCourse, AddonCollege])],
  controllers: [AddonsController],
  providers: [AddonsService],
  exports: [AddonsService],
})
export class AddonsModule {}
