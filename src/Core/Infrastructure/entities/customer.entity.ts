import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Order } from './order-entity';


@Entity({ name: 'customers' })
export class Customer {
  @PrimaryGeneratedColumn({ type: 'integer', name: 'customer_id' })
  customerId: number;

  @Column('character varying', {
    name: 'first_name',
    length: 100,
    nullable: false,
  })
  firstName: string;

  @Column('character varying', {
    name: 'last_name',
    length: 100,
    nullable: false,
  })
  lastName: string;

  @Column('character varying', {
    name: 'email',
    length: 255,
    nullable: false,
    unique: true,
  })
  email: string;

  @Column('character varying', {
    name: 'phone',
    length: 50,
    nullable: true,
  })
  phone: string;

  @Column('text', { name: 'address', nullable: true })
  address: string;

  @Column('character varying', {
    name: 'city',
    length: 100,
    nullable: true,
  })
  city: string;

  @Column('character varying', {
    name: 'country',
    length: 100,
    nullable: true,
  })
  country: string;

  @OneToMany(() => Order, (order) => order.customer)
  orders: Order[];
}