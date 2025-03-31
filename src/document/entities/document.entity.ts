import { DriverProfile } from 'src/driver-profile/entities/driver-profile.entity';
import { Offer } from 'src/offer/entities/offer.entity';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class Document {
  @PrimaryGeneratedColumn()
  id: number;

  // @ManyToOne(() => Offer, { onDelete: 'CASCADE' })
  // @JoinColumn({ name: 'offer', referencedColumnName: 'id' })
  // offer: Offer;

  // @ManyToOne(() => DriverProfile)
  // @JoinColumn({name: 'driverProfile', referencedColumnName: 'id'})
  // driverProfile: DriverProfile | number;

  @Column()
  filename: string;

  @Column()
  path: string;
}
