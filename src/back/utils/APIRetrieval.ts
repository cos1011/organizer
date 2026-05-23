import { QueryMongoose } from "../controllers/CRUDFactory";
import { combined } from "../controllers/CRUDFactory";



export class APIRetrieval {

    queryModel:QueryMongoose;
    queryObj:combined

    constructor(queryModel:QueryMongoose, queryObj:combined ) {
        this.queryModel = queryModel;
        this.queryObj = queryObj;
    }

    filter() {
        const queryObjectDublicate = {...this.queryObj};
        const excludedTerms = ['sort', 'fields', 'page', 'limit'];

        excludedTerms.forEach(el => delete queryObjectDublicate[el]);

        let JSONString = JSON.stringify(queryObjectDublicate).replace(/b(gte|gt|lte|lt)\b/, (match:string) => `$${match}`);

        this.queryModel = this.queryModel.find(JSON.parse(JSONString));

        return this;
    }

    sort() {
        if(this.queryObj.sort) {

            const sortBy = this.queryObj.sort.split(',').join(' ');
            this.queryModel = this.queryModel.sort?.(sortBy);

            return this;
        }

        this.queryModel = this.queryModel.sort?.('-createdAt');

        return this
    }

    selectFields() {
        if(this.queryObj.fields) {

            const selectedFields = this.queryObj.fields.split(',').join(' ');

            this.queryModel = this.queryModel.select?.(selectedFields);
            return this;
        }

        return this;
    }
}
