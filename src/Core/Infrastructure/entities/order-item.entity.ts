import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Order } from './order-entity';
import { Product } from './product.entity';

@Entity({ name: 'order_items' })
export class OrderItem {
  @PrimaryGeneratedColumn({ type: 'integer', name: 'order_item_id' })
  orderItemId: number;

  @Column('integer', { name: 'quantity', nullable: false })
  quantity: number;

  @Column('numeric', {
    name: 'unit_price',
    precision: 10,
    scale: 2,
    nullable: false,
  })
  unitPrice: number;

  @ManyToOne(() => Order, (order) => order.orderItems)
  @JoinColumn({ name: 'order_id' })
  order: Order;

  @ManyToOne(() => Product, (product) => product.orderItems)
  @JoinColumn({ name: 'product_id' })
  product: Product;
}