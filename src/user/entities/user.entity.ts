import { RolEntity } from "src/rol/entities/rol.entity";
import { BeforeInsert, BeforeUpdate, Column, Entity, JoinTable, ManyToMany, PrimaryGeneratedColumn } from "typeorm";
import { hash } from 'bcryptjs';

@Entity({name: 'user'})
export class UserEntity {

    @PrimaryGeneratedColumn('increment')
    id: number;

    @Column({type: 'varchar', length: 255, nullable: false})
    name: string;

    @Column({type: 'varchar', length: 255, nullable: false, unique: true})
    username: string;

    @Column({type: 'varchar', length: 255, nullable: false, unique: true})
    email: string;

    @Column({type: 'varchar', nullable: false})
    password: string;

    @ManyToMany(() => RolEntity, rol => rol.users, {eager: true})
    @JoinTable({
        name: 'user_rol',
        joinColumn: {name: 'user_id'},
        inverseJoinColumn: {name: 'rol_id'}
    })
    roles: RolEntity[];

    @BeforeInsert()
    @BeforeUpdate()
    async hashPasword() {
        if(!this.password) return;
        this.password = await hash(this.password, 10);
    }

}
