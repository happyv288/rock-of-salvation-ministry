"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const asyncHandler = (fn) => (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch((err) => {
        console.error("============== ERROR ==============");
        console.error(err);
        console.error("===================================");
        next(err);
    });
};
exports.default = asyncHandler;
