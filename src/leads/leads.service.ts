import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { Lead } from './entities/lead.entity.js';
import { LeadCreateDto, LeadUpdateDto } from './dto/lead.dto.js';
import { ApiResponse } from '../common/dto/api-response.dto.js';
import { PagedResponse } from '../common/dto/paged-response.dto.js';
import { PaginationParamsDto } from '../common/dto/pagination-params.dto.js';

@Injectable()
export class LeadsService {
  constructor(
    @InjectRepository(Lead)
    private readonly leadRepo: Repository<Lead>,
  ) {}

  async getPagedAsync(params: PaginationParamsDto): Promise<ApiResponse<PagedResponse<Lead>>> {
    const pageNumber = params.pageNumber || 1;
    const pageSize = params.pageSize || 10;
    const skip = (pageNumber - 1) * pageSize;

    const where: any = { isDeleted: false };
    if (params.search) {
      where.fullName = Like(`%${params.search}%`);
    }

    const [items, totalCount] = await this.leadRepo.findAndCount({
      where,
      relations: { assignedToUser: true },
      order: { createdAt: 'DESC' },
      skip,
      take: pageSize,
    });

    return ApiResponse.successResponse(new PagedResponse(items, totalCount, pageNumber, pageSize));
  }

  async getByIdAsync(id: number): Promise<ApiResponse<Lead>> {
    const lead = await this.leadRepo.findOne({
      where: { id, isDeleted: false },
      relations: { assignedToUser: true },
    });
    if (!lead) {
      return ApiResponse.failResponse('Lead not found', 'NOT_FOUND');
    }
    return ApiResponse.successResponse(lead);
  }

  async createAsync(dto: LeadCreateDto): Promise<ApiResponse<Lead>> {
    const lead = this.leadRepo.create({
      fullName: dto.fullName,
      phoneNumber: dto.phoneNumber,
      email: dto.email ?? null,
      courseInterested: dto.courseInterested ?? null,
      collegeInterested: dto.collegeInterested ?? null,
      source: dto.source ?? 0,
      status: 0,
      priority: dto.priority ?? 1,
      notes: dto.notes ?? null,
      followUpDate: dto.followUpDate ? new Date(dto.followUpDate) : null,
      assignedToUserId: dto.assignedToUserId ?? null,
      isDeleted: false,
    });
    const saved = await this.leadRepo.save(lead);
    return ApiResponse.successResponse(saved, 'Lead created successfully');
  }

  async updateAsync(dto: LeadUpdateDto): Promise<ApiResponse<Lead>> {
    const lead = await this.leadRepo.findOne({
      where: { id: dto.id, isDeleted: false },
    });
    if (!lead) {
      return ApiResponse.failResponse('Lead not found', 'NOT_FOUND');
    }
    Object.assign(lead, {
      ...dto,
      followUpDate: dto.followUpDate ? new Date(dto.followUpDate) : lead.followUpDate,
    });
    const saved = await this.leadRepo.save(lead);
    return ApiResponse.successResponse(saved, 'Lead updated successfully');
  }

  async deleteAsync(id: number): Promise<ApiResponse<boolean>> {
    const lead = await this.leadRepo.findOne({
      where: { id, isDeleted: false },
    });
    if (!lead) {
      return ApiResponse.failResponse('Lead not found', 'NOT_FOUND');
    }
    lead.isDeleted = true;
    await this.leadRepo.save(lead);
    return ApiResponse.successResponse(true, 'Lead deleted successfully');
  }

  async updateStatusAsync(id: number, status: number): Promise<ApiResponse<Lead>> {
    const lead = await this.leadRepo.findOne({
      where: { id, isDeleted: false },
    });
    if (!lead) {
      return ApiResponse.failResponse('Lead not found', 'NOT_FOUND');
    }
    lead.status = status;
    const saved = await this.leadRepo.save(lead);
    return ApiResponse.successResponse(saved, 'Lead status updated successfully');
  }

  async getDashboardStatsAsync(): Promise<ApiResponse<any>> {
    const leads = await this.leadRepo.find({ where: { isDeleted: false } });
    const totalLeads = leads.length;

    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    let totalNew = 0;
    let totalContacted = 0;
    let totalConverted = 0;
    let totalRejected = 0;
    let leadsToday = 0;
    let leadsThisMonth = 0;

    const leadsBySource: Record<string, number> = {};
    const leadsByStatus: Record<string, number> = {};
    const leadsByPriority: Record<string, number> = {};
    const monthlyMap: Record<string, number> = {};

    for (const l of leads) {
      if (l.status === 0) totalNew++;
      else if (l.status === 1) totalContacted++;
      else if (l.status === 2) totalConverted++;
      else if (l.status === 3) totalRejected++;

      const srcKey = String(l.source);
      leadsBySource[srcKey] = (leadsBySource[srcKey] || 0) + 1;

      const statusKey = String(l.status);
      leadsByStatus[statusKey] = (leadsByStatus[statusKey] || 0) + 1;

      const prioKey = String(l.priority);
      leadsByPriority[prioKey] = (leadsByPriority[prioKey] || 0) + 1;

      if (l.createdAt) {
        const d = new Date(l.createdAt);
        if (d >= startOfToday) leadsToday++;
        if (d >= startOfMonth) leadsThisMonth++;
        const monthKey = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
        monthlyMap[monthKey] = (monthlyMap[monthKey] || 0) + 1;
      }
    }

    const conversionRate = totalLeads > 0 ? Number(((totalConverted / totalLeads) * 100).toFixed(2)) : 0;

    const monthlyLeads = Object.entries(monthlyMap)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, count]) => ({ month, count }));

    return ApiResponse.successResponse({
      totalLeads,
      totalNew,
      totalContacted,
      totalConverted,
      totalRejected,
      conversionRate,
      leadsToday,
      leadsThisMonth,
      leadsBySource,
      leadsByStatus,
      leadsByPriority,
      monthlyLeads,
    });
  }
}
