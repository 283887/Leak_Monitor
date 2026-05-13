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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmailsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const monitored_email_entity_1 = require("./entities/monitored-email.entity");
const bullmq_1 = require("@nestjs/bullmq");
const bullmq_2 = require("bullmq");
let EmailsService = class EmailsService {
    constructor(repo, mailQueue) {
        this.repo = repo;
        this.mailQueue = mailQueue;
    }
    async addEmail(userId, email) {
        const newEmail = this.repo.create({ email, user: userId });
        await this.repo.save(newEmail);
        await this.mailQueue.add('notifications_queue', {
            type: 'VERIFICATION_LINK',
            data: { to: email, link: `http://localhost:3000/emails/verify?token=XYZ` }
        });
        return newEmail;
    }
    async findAll(userId) {
        return this.repo.find({ where: { user: { id: userId } } });
    }
};
exports.EmailsService = EmailsService;
exports.EmailsService = EmailsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(monitored_email_entity_1.MonitoredEmail)),
    __param(1, (0, bullmq_1.InjectQueue)('notifications_queue')),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        bullmq_2.Queue])
], EmailsService);
//# sourceMappingURL=emails.service.js.map