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
exports.LeaksService = void 0;
const common_1 = require("@nestjs/common");
const elasticsearch_1 = require("@nestjs/elasticsearch");
const crypto = require("crypto");
let LeaksService = class LeaksService {
    constructor(elasticsearchService) {
        this.elasticsearchService = elasticsearchService;
    }
    hashEmail(email) {
        return crypto.createHash('sha256').update(email.toLowerCase().trim()).digest('hex');
    }
    async findBreachesByEmail(email) {
        const emailHash = this.hashEmail(email);
        try {
            const result = await this.elasticsearchService.search({
                index: 'breaches',
                query: {
                    match: { email_hash: emailHash },
                },
            });
            return result.hits.hits.map((hit) => hit._source);
        }
        catch (error) {
            console.error('Błąd podczas przeszukiwania Elasticsearch:', error);
            return [];
        }
    }
};
exports.LeaksService = LeaksService;
exports.LeaksService = LeaksService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [elasticsearch_1.ElasticsearchService])
], LeaksService);
//# sourceMappingURL=leaks.service.js.map