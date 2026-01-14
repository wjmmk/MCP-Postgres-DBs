import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Category } from './category.entity';
import { OrderItem } from './order-item.entity';

@Entity({ name: 'products' })
export class Product {
	@PrimaryGeneratedColumn({ type: 'integer', name: 'product_id' })
	productId: number;

	@Column('character varying', {
		name: 'product_name',
		length: 255,
		nullable: false,
	})
	productName: string;

	@Column('text', { name: 'description', nullable: true })
	description: string;

	@Column('numeric', {
		name: 'price',
		precision: 10,
		scale: 2,
		nullable: false,
	})
	price: number;

	@Column('integer', { name: 'stock', nullable: false })
	stock: number;

	@ManyToOne(() => Category, (category) => category.products)
	@JoinColumn({ name: 'category_id' })
	category: Category;

	@OneToMany(() => OrderItem, (orderItem) => orderItem.product)
	orderItems: OrderItem[];
}