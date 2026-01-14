import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Product } from './product.entity';

@Entity({ name: 'categories' })
export class Category {
  @PrimaryGeneratedColumn({ type: 'integer', name: 'category_id' })
  categoryId: number;

  @Column('character varying', {
    name: 'category_name',
    length: 255,
    nullable: false,
  })
  categoryName: string;

  @Column('text', { name: 'description', nullable: true })
  description: string;

  @OneToMany(() => Product, (product) => product.category)
  products: Product[];
}