import { Args, Int, Mutation, Query, Resolver } from '@nestjs/graphql'

import { User } from '@/generated/prisma'
import { Authorization } from '@/shared/decorators/auth.decorator'
import { Authorized } from '@/shared/decorators/authorized.decorator'

import { ChangeNotificationsSettingsInput } from './inputs/change-notifications-settings.input'
import { NotificationModel } from './models/notification.model'
import { NotificationsService } from './notifications.service'

@Resolver()
export class NotificationsResolver {
	constructor(private readonly notificationsService: NotificationsService) {}

	@Authorization()
	@Query(() => Int, { name: 'findUnreadNotificationsCount' })
	public async findUnreadCount(@Authorized() user: User) {
		return this.notificationsService.findUnreadCount(user)
	}

	@Authorization()
	@Query(() => [NotificationModel], { name: 'findNotificationsByUser' })
	public async findByUser(@Authorized() user: User) {
		return this.notificationsService.findByUser(user)
	}

	@Authorization()
	@Mutation(() => Boolean, { name: 'changeNotificationsSettings' })
	public async changeSettings(
		@Authorized() user: User,
		@Args('data') input: ChangeNotificationsSettingsInput
	) {
		await this.notificationsService.changeSettings(user, input)
		return true
	}
}
