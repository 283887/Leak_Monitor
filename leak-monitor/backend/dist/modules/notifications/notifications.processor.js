"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationsProcessor = void 0;
const bullmq_1 = require("@nestjs/bullmq");
const mailer_service_1 = require("./mailer.service");
let NotificationsProcessor = class NotificationsProcessor extends bullmq_1.WorkerHost {
    constructor(mailerService) {
        super();
        this.mailerService = mailerService;
    }
    async process(job) {
        const { type, data } = job.data;
        if (type === 'LEAK_ALERT') {
            await this.mailerService.sendLeakAlert(data.to, data.email, data.source);
        }
        return {};
    }
};
exports.NotificationsProcessor = NotificationsProcessor;
exports.NotificationsProcessor = NotificationsProcessor = __decorate([
    (0, bullmq_1.Processor)('notifications_queue'),
    __metadata("design:paramtypes", [mailer_service_1.MailerService])
], NotificationsProcessor);
//# sourceMappingURL=notifications.processor.js.map