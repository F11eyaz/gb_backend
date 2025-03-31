import { Module } from '@nestjs/common';
import { DocumentService } from './document.service';
import { DocumentController } from './document.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Offer } from 'src/offer/entities/offer.entity';
import { OfferModule } from 'src/offer/offer.module';
import { Document } from './entities/document.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Document]), OfferModule],
  controllers: [DocumentController],
  providers: [DocumentService],
})
export class DocumentModule {}
