"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MailProcessor = void 0;
const bullmq_1 = require("@nestjs/bullmq");
const common_1 = require("@nestjs/common");
let MailProcessor = class MailProcessor extends bullmq_1.WorkerHost {
    async process(job) {
        const { email, subject } = job.data;
        switch (job.name) {
            case 'send-welcome':
                console.log(`Wysyłanie maila powitalnego do: ${email}`);
                break;
            case 'send-alert':
                console.log(`Wysyłanie alertu o wycieku do: ${email}`);
                break;
        }
        return {};
    }
};
exports.MailProcessor = MailProcessor;
exports.MailProcessor = MailProcessor = __decorate([
    (0, bullmq_1.Processor)('mail-queue'),
    (0, common_1.Injectable)()
], MailProcessor);
//# sourceMappingURL=mail.processor.js.map