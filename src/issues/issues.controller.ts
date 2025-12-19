import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Req,
} from '@nestjs/common';
import { IssuesService } from './issues.service';

@Controller('issues')
export class IssuesController {
  constructor(private readonly service: IssuesService) {}

  @Post()
  create(@Body() body, @Req() req) {
    return this.service.create(body, req.user);
  }

  @Get()
  findAll(@Req() req) {
    return this.service.findAll(req.user);
  }

  @Patch(':id')
  update(@Param('id') id, @Body() body, @Req() req) {
    return this.service.update(id, body, req.user);
  }

  @Delete(':id')
  remove(@Param('id') id, @Req() req) {
    return this.service.delete(id, req.user);
  }
}
