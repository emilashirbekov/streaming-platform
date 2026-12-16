import { Field, ID, ObjectType } from '@nestjs/graphql'

import { ChatMessage } from '@/generated/prisma'
import { UserModel } from '@/modules/auth/account/models/user.model'
import { StreamModel } from '@/modules/stream/models/stream.model'

@ObjectType()
export class ChatMessagesModel implements ChatMessage {
	@Field(() => ID)
	id: string

	@Field(() => String)
	text: string

	@Field(() => UserModel)
	user: UserModel

	@Field(() => String)
	userId: string

	@Field(() => StreamModel)
	stream: StreamModel

	@Field(() => String)
	streamId: string

	@Field(() => Date)
	createdAt: Date

	@Field(() => Date)
	updatedAt: Date
}
