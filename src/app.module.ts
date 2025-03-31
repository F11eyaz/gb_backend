import { Module } from '@nestjs/common';
import { AppController } from './app.controller';

import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { OfferModule } from './offer/offer.module';
import { APP_GUARD } from '@nestjs/core';
import { JwtAuthGuard } from './auth/jwt-auth.guard';
import { TypeOrmModule } from '@nestjs/typeorm';
import * as dotenv from 'dotenv'
import { Offer } from './offer/entities/offer.entity';
import { SnakeNamingStrategy } from 'typeorm-naming-strategies';
import { DocumentModule } from './document/document.module';
import { DriverProfileModule } from './driver-profile/driver-profile.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';

dotenv.config()

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT) || 5432,
      username: process.env.DB_USERNAME || 'postgres',
      password: process.env.DB_PASSWORD || '0000',
      database: process.env.DB_NAME || 'gb',
      entities: [__dirname + '/**/*.entity{.ts,.js}'], 
      autoLoadEntities: true,
      synchronize: true,
      namingStrategy: new SnakeNamingStrategy(),
    }),
    TypeOrmModule.forFeature([AuthModule, UsersModule, OfferModule]),
    AuthModule,
    UsersModule,
    OfferModule,
    DocumentModule,
    DriverProfileModule,
  ],
  controllers: [AppController],
  providers: [
    // {
    //   provide: APP_GUARD,
    //   useClass: JwtAuthGuard,
    // },
  ],
})
export class AppModule {}
