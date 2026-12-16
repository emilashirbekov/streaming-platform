import { Field, ID, ObjectType } from '@nestjs/graphql'

import { Stream } from '@/generated/prisma'
import { UserModel } from '@/modules/auth/account/models/user.model'
import { CategoryModel } from '@/modules/category/model/category.model'
import { ChatMessagesModel } from '@/modules/chat/models/chat-message.model'

@ObjectType()
export class StreamModel implements Stream {
	@Field(() => ID)
	id: string

	@Field(() => String)
	title: string

	@Field(() => String, { nullable: true })
	thumbnailUrl: string

	@Field(() => String, { nullable: true })
	ingressId: string

	@Field(() => String, { nullable: true })
	serverUrl: string

	@Field(() => String, { nullable: true })
	streamKey: string

	@Field(() => Boolean)
	isLive: boolean

	@Field(() => Boolean)
	isChatEnabled: boolean

	@Field(() => Boolean)
	isChatFollowersOnly: boolean

	@Field(() => Boolean)
	isChatPremiumFollowersOnly: boolean

	@Field(() => [ChatMessagesModel])
	chatMessages: ChatMessagesModel

	@Field(() => UserModel)
	user: UserModel

	@Field(() => String)
	userId: string

	@Field(() => String)
	categoryId: string

	@Field(() => CategoryModel)
	category: CategoryModel

	@Field(() => ID)
	createdAt: Date

	@Field(() => ID)
	updatedAt: Date
}
