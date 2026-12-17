import { Field, ID, ObjectType } from '@nestjs/graphql'

import { Follow } from '@/generated/prisma'
import { UserModel } from '@/modules/auth/account/models/user.model'

@ObjectType()
export class FollowModel implements Follow {
	@Field(() => ID)
	id: string

	@Field(() => String)
	followerId: string

	@Field(() => String)
	userId: string

	@Field(() => String)
	followingId: string

	@Field(() => UserModel)
	following: UserModel

	@Field(() => UserModel)
	follower: UserModel

	@Field(() => Date)
	createdAt: Date

	@Field(() => Date)
	updatedAt: Date
}
