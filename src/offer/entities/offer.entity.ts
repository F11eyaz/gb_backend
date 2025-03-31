import { Column, CreateDateColumn, Entity, PrimaryColumn, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Offer {

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    orderNumber:  string

    @Column()
    price: number

    @Column()
    logist:  string

    @Column()
    comment:  string

    @CreateDateColumn()
    createdAt:  Date

    @CreateDateColumn()
    updatedAt:  Date

}
