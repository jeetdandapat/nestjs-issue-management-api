import { Module, MiddlewareConsumer, NestModule } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { IssuesModule } from './issues/issues.module';
import { UserContextMiddleware } from './common/middleware/user-context.middleware';

@Module({
  imports: [
    MongooseModule.forRoot(process.env.MONGO_URL!),
    IssuesModule,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(UserContextMiddleware).forRoutes('*');
  }
}
