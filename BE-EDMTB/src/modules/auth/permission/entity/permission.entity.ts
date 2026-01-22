import {
  Column,
  Entity,
  Generated,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryColumn,
} from 'typeorm';
import { Role } from '../../role/entity/role.entity';

@Entity()
export class Permission {
  @Index()
  @Generated('increment')
  @Column()
  id: number;

  @PrimaryColumn()
  name: string;

  @PrimaryColumn()
  roleId: number;

  /* roleId INT FOREIGN KEY REFERENCES roles(id) ON DELETE CASCADE ON UPDATE CASCADE */
  @ManyToOne(() => Role, (role) => role.id, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  @JoinColumn({ name: 'roleId' })
  role: Role;

  @Column()
  haveAdd: boolean;

  @Column()
  haveEdit: boolean;

  @Column()
  haveDelete: boolean;

  @Column()
  haveView: boolean;

  @Column({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    comment: 'Fecha de creación',
  })
  creationDate: Date;

  @Column({
    type: 'timestamptz',
    nullable: true,
    comment: 'Fecha de actualización',
  })
  editionDate: Date;
}
