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
exports.ReviewsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const reviews_service_1 = require("./reviews.service");
const create_review_dto_1 = require("./dto/create-review.dto");
const update_review_dto_1 = require("./dto/update-review.dto");
let ReviewsController = class ReviewsController {
    constructor(reviewsService) {
        this.reviewsService = reviewsService;
    }
    find() {
        return this.reviewsService.find();
    }
    aggregateReviews(minRating) {
        const ratingThreshold = Number(minRating) || 1;
        return this.reviewsService.aggregateReviews(ratingThreshold);
    }
    findById(id) {
        return this.reviewsService.findById(id);
    }
    create(dto) {
        return this.reviewsService.create(dto);
    }
    findByIdAndUpdate(id, dto) {
        return this.reviewsService.findByIdAndUpdate(id, dto);
    }
    findByIdAndDelete(id) {
        return this.reviewsService.findByIdAndDelete(id);
    }
};
exports.ReviewsController = ReviewsController;
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Получить все отзывы' }),
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ReviewsController.prototype, "find", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Агрегация отзывов (средний рейтинг и т.д.)' }),
    (0, swagger_1.ApiQuery)({ name: 'minRating', required: false, type: Number, description: 'Минимальный рейтинг (по умолчанию 1)' }),
    (0, common_1.Get)('stats'),
    __param(0, (0, common_1.Query)('minRating')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ReviewsController.prototype, "aggregateReviews", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Получить отзыв по ID' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Mongo ObjectId отзыва' }),
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ReviewsController.prototype, "findById", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Создать отзыв' }),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_review_dto_1.CreateReviewDto]),
    __metadata("design:returntype", void 0)
], ReviewsController.prototype, "create", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Обновить отзыв' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Mongo ObjectId отзыва' }),
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_review_dto_1.UpdateReviewDto]),
    __metadata("design:returntype", void 0)
], ReviewsController.prototype, "findByIdAndUpdate", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Удалить отзыв' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Mongo ObjectId отзыва' }),
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ReviewsController.prototype, "findByIdAndDelete", null);
exports.ReviewsController = ReviewsController = __decorate([
    (0, swagger_1.ApiTags)('Reviews (MongoDB)'),
    (0, common_1.Controller)('reviews'),
    __metadata("design:paramtypes", [reviews_service_1.ReviewsService])
], ReviewsController);
//# sourceMappingURL=reviews.controller.js.map