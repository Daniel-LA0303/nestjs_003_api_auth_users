import { UserEntity } from "src/user/entities/user.entity";
import { EntityRepository, Repository } from "typeorm";


@EntityRepository(UserEntity)
export class AuthRepository extends Repository<UserEntity> {}