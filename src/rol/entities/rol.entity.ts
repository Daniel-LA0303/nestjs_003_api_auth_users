import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from "typeorm";
import { RolName } from "../rol.enum";
import { UserEntity } from "src/user/entities/user.entity";


@Entity({name: 'rol'})
export class RolEntity {

    @PrimaryGeneratedColumn('increment')
    id: number;

    @Column({type: 'varchar', length: 10, nullable: false, unique: true})
    rolName: RolName;

    @ManyToMany(type => UserEntity, user => user.roles)
    users: UserEntity[];

}
