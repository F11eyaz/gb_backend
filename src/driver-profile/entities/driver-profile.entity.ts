import path from 'path';
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class DriverProfile {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({default: null})
  orderNumber: string;

  @Column('jsonb', { default: () => "'[]'::jsonb" }) // Исправляем default
documents: {
  id: number;
  fileName: string;
  path: string;
  url: string;
  uploadedAt: Date;
}[];


  @Column('jsonb', { default: {} })
  personalData: {
    phone_check?: boolean;
    kaspi_kz_check?: boolean;
    get_contact_check?: boolean;
    technical_passport_call_check?: boolean;
    blacklist_check?: boolean;
    company_recommendations_check?: boolean;
    has_transport_history?: boolean;

    // Контрольные вопросы
    are_floors_even?: boolean; // Полы ровные
    is_tent_intact?: boolean; // Тент целый
    has_seal_cable?: boolean; // Пломбировочный трос имеется
    does_ref_support_mode?: boolean; // Если реф, режим поддерживает
    is_ref_clean_no_smell?: boolean; // Реф чистый, запахов нет
    has_self_writer?: boolean; // Самописец имеется
    is_physical_person?: boolean; // Машина оформлена на физ лицо

    // Номера телефонов
    phone_numbers?: string; // Хранится как строка (CSV) или можно переделать в массив
  };
}
