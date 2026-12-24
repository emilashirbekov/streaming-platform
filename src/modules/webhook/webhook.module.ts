import { MiddlewareConsumer, Module, RequestMethod } from '@nestjs/common'

import { RawBodyMiddleware } from '@/shared/middlewares/raw-body.middleware'

import { NotificationsService } from '../notifications/notifications.service'

import { WebhookController } from './webhook.controller'
import { WebhookService } from './webhook.service'

@Module({
	controllers: [WebhookController],
	providers: [WebhookService, NotificationsService]
})
export class WebhookModule {
	public configure(consumer: MiddlewareConsumer) {
		consumer.apply(RawBodyMiddleware).forRoutes({
			path: 'webhook/liveKit',
			method: RequestMethod.POST
		})
	}
}
