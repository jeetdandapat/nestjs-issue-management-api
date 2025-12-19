import { Injectable, ForbiddenException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Issue } from './issue.schema';

@Injectable()
export class IssuesService {
  constructor(
    @InjectModel(Issue.name) private issueModel: Model<Issue>,
  ) {}

  create(data: any, user: any) {
    return this.issueModel.create({
      ...data,
      organizationId: user.organizationId,
      createdBy: user.userId,
      status: 'OPEN',
    });
  }

  findAll(user: any) {
    return this.issueModel.find({
      organizationId: user.organizationId,
    });
  }

  update(id: string, data: any, user: any) {
    if (user.role !== 'ADMIN') {
      throw new ForbiddenException('Only ADMIN allowed');
    }
    return this.issueModel.findByIdAndUpdate(id, data, {
      new: true,
    });
  }

  delete(id: string, user: any) {
    if (user.role !== 'ADMIN') {
      throw new ForbiddenException('Only ADMIN allowed');
    }
    return this.issueModel.findByIdAndDelete(id);
  }
}
