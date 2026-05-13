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
exports.ScannerProcessor = void 0;
const bullmq_1 = require("@nestjs/bullmq");
const scanner_service_1 = require("./scanner.service");
let ScannerProcessor = class ScannerProcessor extends bullmq_1.WorkerHost {
    constructor(scannerService) {
        super();
        this.scannerService = scannerService;
    }
    async process(job) {
        const { email, userId } = job.data;
        console.log(`🔍 Rozpoczynam skanowanie dla: ${email}`);
        return await this.scannerService.scanEmail(email, userId);
    }
};
exports.ScannerProcessor = ScannerProcessor;
exports.ScannerProcessor = ScannerProcessor = __decorate([
    (0, bullmq_1.Processor)('scanner_queue'),
    __metadata("design:paramtypes", [scanner_service_1.ScannerService])
], ScannerProcessor);
//# sourceMappingURL=scanner.processor.js.map