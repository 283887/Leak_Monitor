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
exports.LeaksController = void 0;
const common_1 = require("@nestjs/common");
const leaks_service_1 = require("./leaks.service");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
let LeaksController = class LeaksController {
    constructor(leaksService) {
        this.leaksService = leaksService;
    }
    async checkMyEmail(email) {
        const breaches = await this.leaksService.findBreachesByEmail(email);
        return {
            email,
            found: breaches.length > 0,
            count: breaches.length,
            details: breaches,
        };
    }
};
exports.LeaksController = LeaksController;
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Get)('check'),
    __param(0, (0, common_1.Query)('email')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LeaksController.prototype, "checkMyEmail", null);
exports.LeaksController = LeaksController = __decorate([
    (0, common_1.Controller)('leaks'),
    __metadata("design:paramtypes", [leaks_service_1.LeaksService])
], LeaksController);
//# sourceMappingURL=leaks.controller.js.map