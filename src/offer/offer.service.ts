import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateOfferDto } from './dto/create-offer.dto';
import { UpdateOfferDto } from './dto/update-offer.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Offer } from './entities/offer.entity';
import { Repository } from 'typeorm';

@Injectable()
export class OfferService {
  
  constructor(
    @InjectRepository(Offer)
    private readonly offerRepository: Repository<Offer>
  ){}

  async checkExistingLink(id: number){
    const offer = await this.offerRepository.findOne({where:{id}})
    if(!offer){
      throw new NotFoundException("Предложение с таким ID не найден")
    }
    return offer
  }

  async create(createOfferDto: CreateOfferDto) {
    return await this.offerRepository.save(createOfferDto)
  }

  async findAll(orderNumber: string) {
    return await this.offerRepository.find({where: {orderNumber}});
  }

  async findOne(id: number) {
    const offer = await this.checkExistingLink(id)
    return offer;
  }

  async update(id: number, updateOfferDto: UpdateOfferDto) {
    await this.checkExistingLink(id)
    return await this.offerRepository.update(id, updateOfferDto);

  }

  async remove(id: number) {
    await this.checkExistingLink(id)
    return await this.offerRepository.delete(id) ;
  }
}
