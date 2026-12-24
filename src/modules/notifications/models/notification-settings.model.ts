import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql'

import { NotificationSettings, NotificationType } from '@/generated/prisma'

registerEnumType(NotificationType, { name: 'NotificationType' })

@ObjectType()
export class NotificationSettingsModel implements NotificationSettings {
	@Field(() => ID)
	id: string

	@Field(() => Boolean)
	siteNotifications: boolean

	@Field(() => Boolean)
	telegramNotifications: boolean

	@Field(() => ID, { nullable: true })
	userId: string | null

	@Field(() => Date)
	createdAt: Date

	@Field(() => Date)
	updatedAt: Date
}
