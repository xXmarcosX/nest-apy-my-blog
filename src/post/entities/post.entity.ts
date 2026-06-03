import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity()
export class Post {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column({ unique: true })
  slug: string;

  @Column('text')
  content: string;

  @Column()
  excerpt: string;

  @Column({ nullable: true })
  coverImageUrl?: string;

  @Column({ default: false })
  published: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  constructor(
    title: string,
    slug: string,
    content: string,
    excerpt: string,
    coverImageUrl: string,
    published: boolean,
    id: string,
    createdAt: Date,
    updatedAt: Date
  ) {
    this.title = title;
    this.slug = slug;
    this.content = content;
    this.excerpt = excerpt;
    this.coverImageUrl = coverImageUrl;
    this.published = published ?? false; 
    this.id = id;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }
}