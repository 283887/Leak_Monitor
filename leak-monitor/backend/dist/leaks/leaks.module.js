"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LeaksModule = void 0;
const common_1 = require("@nestjs/common");
const elasticsearch_1 = require("@nestjs/elasticsearch");
const config_1 = require("@nestjs/config");
const leaks_service_1 = require("./leaks.service");
const leaks_controller_1 = require("./leaks.controller");
let LeaksModule = class LeaksModule {
};
exports.LeaksModule = LeaksModule;
exports.LeaksModule = LeaksModule = __decorate([
    (0, common_1.Module)({
        imports: [
            elasticsearch_1.ElasticsearchModule.registerAsync({
                imports: [config_1.ConfigModule],
                useFactory: async (configService) => ({
                    node: configService.get('ELASTICSEARCH_NODE'),
                }),
                inject: [config_1.ConfigService],
            }),
        ],
        providers: [leaks_service_1.LeaksService],
        controllers: [leaks_controller_1.LeaksController],
        exports: [leaks_service_1.LeaksService],
    })
], LeaksModule);
//# sourceMappingURL=leaks.module.js.map