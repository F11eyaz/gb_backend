import { Module } from '@nestjs/common';
import { DriverProfileService } from './driver-profile.service';
import { DriverProfileController } from './driver-profile.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DriverProfile } from './entities/driver-profile.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DriverProfile])],
  controllers: [DriverProfileController],
  providers: [DriverProfileService],
})
export class DriverProfileModule {}
