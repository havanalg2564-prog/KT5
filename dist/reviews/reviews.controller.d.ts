import { ReviewsService } from './reviews.service';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';
export declare class ReviewsController {
    private reviewsService;
    constructor(reviewsService: ReviewsService);
    find(): Promise<(import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, import("./review.schema").Review, {}, {}> & import("./review.schema").Review & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, {}, {}> & import("mongoose").Document<unknown, {}, import("./review.schema").Review, {}, {}> & import("./review.schema").Review & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>)[]>;
    aggregateReviews(minRating?: string): import("mongoose").Aggregate<any[]>;
    findById(id: string): Promise<import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, import("./review.schema").Review, {}, {}> & import("./review.schema").Review & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, {}, {}> & import("mongoose").Document<unknown, {}, import("./review.schema").Review, {}, {}> & import("./review.schema").Review & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>>;
    create(dto: CreateReviewDto): Promise<import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, import("./review.schema").Review, {}, {}> & import("./review.schema").Review & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, {}, {}> & import("mongoose").Document<unknown, {}, import("./review.schema").Review, {}, {}> & import("./review.schema").Review & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>>;
    findByIdAndUpdate(id: string, dto: UpdateReviewDto): Promise<import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, import("./review.schema").Review, {}, {}> & import("./review.schema").Review & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, {}, {}> & import("mongoose").Document<unknown, {}, import("./review.schema").Review, {}, {}> & import("./review.schema").Review & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>>;
    findByIdAndDelete(id: string): Promise<import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, import("./review.schema").Review, {}, {}> & import("./review.schema").Review & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, {}, {}> & import("mongoose").Document<unknown, {}, import("./review.schema").Review, {}, {}> & import("./review.schema").Review & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>>;
}
