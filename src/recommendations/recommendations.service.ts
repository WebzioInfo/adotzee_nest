import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Course } from '../courses/entities/course.entity.js';
import { College } from '../colleges/entities/college.entity.js';
import { AddonCourse } from '../addons/entities/addon-course.entity.js';
import { RecommendationRequestDto } from './dto/recommendation.dto.js';
import { ApiResponse } from '../common/dto/api-response.dto.js';

const SEMANTIC_MAP: Record<string, string[]> = {
  engineering: ['tech', 'b.tech', 'm.tech', 'computer', 'civil', 'mechanical', 'electrical', 'electronics'],
  medicine: ['mbbs', 'doctor', 'health', 'pharma', 'nursing', 'dentistry', 'bds'],
  management: ['mba', 'bba', 'business', 'admin', 'finance', 'marketing', 'hr'],
  science: ['b.sc', 'm.sc', 'physics', 'chemistry', 'biology', 'maths'],
  arts: ['b.a', 'humanities', 'social', 'literature', 'history'],
  commerce: ['b.com', 'm.com', 'accounting', 'ca', 'cs'],
};

@Injectable()
export class RecommendationsService {
  constructor(
    @InjectRepository(Course)
    private readonly courseRepo: Repository<Course>,
    @InjectRepository(College)
    private readonly collegeRepo: Repository<College>,
    @InjectRepository(AddonCourse)
    private readonly addonRepo: Repository<AddonCourse>,
  ) {}

  private expandKeywords(interests: string): string[] {
    if (!interests?.trim()) return [];
    const keywords = interests
      .split(/[\s,;]+/)
      .map((k) => k.trim().toLowerCase())
      .filter(Boolean);
    const expanded = new Set<string>(keywords);

    for (const kw of keywords) {
      const synonyms = SEMANTIC_MAP[kw];
      if (synonyms) {
        synonyms.forEach((s) => expanded.add(s));
      }
    }
    return Array.from(expanded);
  }

  private scoreCourse(course: Course, keywords: string[], req: RecommendationRequestDto): number {
    let score = 0;
    const name = (course.name || '').toLowerCase();
    const stream = (course.stream || '').toLowerCase();
    const type = (course.type || '').toLowerCase();
    const duration = (course.duration || '').toLowerCase();

    let interestScore = 0;
    for (const kw of keywords) {
      if (name.includes(kw)) interestScore += 10;
    }
    score += Math.min(interestScore, 35);

    if (req.preferredStream && stream === req.preferredStream.toLowerCase()) score += 20;
    if (req.preferredCourseType && type === req.preferredCourseType.toLowerCase()) score += 10;
    if (req.preferredDuration && duration.includes(req.preferredDuration.toLowerCase())) score += 10;

    return score;
  }

  private scoreCollege(college: College, keywords: string[], location?: string): number {
    let score = 0;
    const name = (college.name || '').toLowerCase();
    const address = (college.address || '').toLowerCase();

    let interestScore = 0;
    for (const kw of keywords) {
      if (name.includes(kw)) interestScore += 10;
    }
    score += Math.min(interestScore, 35);

    if (location && address.includes(location.toLowerCase())) {
      score += 15;
    }
    if (college.isRecommended) {
      score += 10;
    }
    return score;
  }

  async getRecommendationsAsync(request: RecommendationRequestDto): Promise<ApiResponse<any>> {
    const keywords = this.expandKeywords(request.interests);

    const [courses, colleges, addons] = await Promise.all([
      this.courseRepo.find({ where: { isDeleted: false } }),
      this.collegeRepo.find({ where: { isDeleted: false } }),
      this.addonRepo.find({ where: { isDeleted: false } }),
    ]);

    const recommendedCourses = courses
      .map((c) => ({ item: c, score: this.scoreCourse(c, keywords, request) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 10)
      .map((x) => x.item);

    const recommendedColleges = colleges
      .map((c) => ({ item: c, score: this.scoreCollege(c, keywords, request.location) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 10)
      .map((x) => x.item);

    const recommendedAddons = addons
      .filter((a) => keywords.some((kw) => a.name.toLowerCase().includes(kw)))
      .slice(0, 10);

    return ApiResponse.successResponse({
      recommendedCourses,
      recommendedColleges,
      recommendedAddons,
    });
  }
}
