import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql'

import { Notification, NotificationType } from '@/generated/prisma'

registerEnumType(NotificationType, { name: 'NotificationType' })

@ObjectType()
export class NotificationModel implements Notification {
	@Field(() => ID)
	id: string

	@Field(() => String)
	message: string

	@Field(() => NotificationType)
	type: NotificationType

	@Field(() => Boolean)
	isRead: boolean

	@Field(() => Date)
	createdAt: Date

	@Field(() => Date)
	updatedAt: Date

	@Field(() => ID)
	userId: string
}
