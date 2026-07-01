const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const DATA_DIR = path.join(__dirname, "../../data");

function ensureDir() {
    if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
    }
}

function getFilePath(collectionName) {
    ensureDir();
    return path.join(DATA_DIR, `${collectionName}.json`);
}

async function readCollection(collectionName) {
    const filePath = getFilePath(collectionName);
    if (!fs.existsSync(filePath)) {
        fs.writeFileSync(filePath, "[]", "utf8");
        return [];
    }

    const raw = await fs.promises.readFile(filePath, "utf8");
    try {
        return JSON.parse(raw);
    } catch {
        return [];
    }
}

async function writeCollection(collectionName, data) {
    const filePath = getFilePath(collectionName);
    await fs.promises.writeFile(filePath, JSON.stringify(data, null, 2), "utf8");
}

class JsonDocument {
    constructor(model, data) {
        this._model = model;
        this._data = { ...data };
        Object.assign(this, this._data);
    }

    toObject() {
        return { ...this._data };
    }

    toJSON() {
        return this.toObject();
    }

    async save() {
        const collectionName = this._model.collectionName;
        const items = await readCollection(collectionName);
        const index = items.findIndex((item) => item._id === this._data._id);

        if (index === -1) {
            items.push(this._data);
        } else {
            items[index] = { ...items[index], ...this._data };
        }

        await writeCollection(collectionName, items);
        this._data = { ...this._data, updatedAt: new Date().toISOString() };
        Object.assign(this, this._data);
        return this;
    }

    async deleteOne() {
        const collectionName = this._model.collectionName;
        const items = await readCollection(collectionName);
        const filtered = items.filter((item) => item._id !== this._data._id);
        await writeCollection(collectionName, filtered);
        return this;
    }
}

class JsonQuery {
    constructor(model, filter = {}, type = "find") {
        this.model = model;
        this.filter = filter;
        this.type = type;
        this.populateFields = [];
        this.sortOptions = {};
        this.skipValue = 0;
        this.limitValue = null;
        this.projection = null;
    }

    populate(field, projection) {
        this.populateFields.push({ field, projection });
        return this;
    }

    sort(sortOptions) {
        this.sortOptions = sortOptions;
        return this;
    }

    skip(value) {
        this.skipValue = value;
        return this;
    }

    limit(value) {
        this.limitValue = value;
        return this;
    }

    select(selection) {
        this.projection = selection;
        return this;
    }

    async then(resolve, reject) {
        try {
            const result = await this.exec();
            resolve(result);
        } catch (error) {
            reject(error);
        }
    }

    async exec() {
        const items = await readCollection(this.model.collectionName);
        let filtered = items.filter((item) => {
            return Object.entries(this.filter).every(([key, value]) => {
                if (value && typeof value === "object" && !Array.isArray(value) && value.$in) {
                    return value.$in.includes(item[key]);
                }

                if (key === "_id") {
                    return item._id === value;
                }

                return item[key] === value;
            });
        });

        if (Object.keys(this.sortOptions).length) {
            filtered = [...filtered].sort((a, b) => {
                for (const [key, direction] of Object.entries(this.sortOptions)) {
                    const aValue = a[key] || "";
                    const bValue = b[key] || "";
                    if (aValue < bValue) return direction === 1 ? -1 : 1;
                    if (aValue > bValue) return direction === 1 ? 1 : -1;
                }
                return 0;
            });
        }

        if (this.skipValue) {
            filtered = filtered.slice(this.skipValue);
        }

        if (this.limitValue) {
            filtered = filtered.slice(0, this.limitValue);
        }

        const result = await Promise.all(filtered.map((item) => this.applyPopulation(item)));
        const wrapped = result.map((item) => this.applyProjection(new JsonDocument(this.model, item)));

        if (this.type === "findOne" || this.type === "findById") {
            return wrapped[0] || null;
        }

        return wrapped;
    }

    async applyPopulation(item) {
        let data = { ...item };

        for (const { field, projection } of this.populateFields) {
            const refValue = data[field];
            if (!refValue) continue;
            const refModel = this.model.references[field];
            if (!refModel) continue;

            const refDoc = await refModel.findById(refValue);
            if (refDoc) {
                const selected = projection ? this.selectFields(refDoc.toObject(), projection) : refDoc.toObject();
                data[field] = selected;
            }
        }

        return data;
    }

    applyProjection(document) {
        if (!this.projection) return document;
        const projection = this.projection.startsWith("-") ? this.projection.slice(1).split(/\s+/).filter(Boolean) : null;
        const data = document.toObject();
        const filtered = {};

        if (projection) {
            Object.entries(data).forEach(([key, value]) => {
                if (!projection.includes(key)) {
                    filtered[key] = value;
                }
            });
            return new JsonDocument(this.model, filtered);
        }

        return document;
    }

    selectFields(data, projection) {
        const fields = projection.split(/\s+/).filter(Boolean);
        const selected = {};
        fields.forEach((field) => {
            if (data[field] !== undefined) {
                selected[field] = data[field];
            }
        });
        return selected;
    }
}

class JsonModel {
    constructor(collectionName) {
        this.collectionName = collectionName;
        this.references = {};
    }

    setReference(field, refModel) {
        this.references[field] = refModel;
    }

    find(filter = {}) {
        return new JsonQuery(this, filter, "find");
    }

    findOne(filter = {}) {
        return new JsonQuery(this, filter, "findOne");
    }

    findById(id) {
        return new JsonQuery(this, { _id: id }, "findById");
    }

    async countDocuments(filter = {}) {
        const items = await readCollection(this.collectionName);
        return items.filter((item) => Object.entries(filter).every(([key, value]) => item[key] === value)).length;
    }

    async create(data) {
        const items = await readCollection(this.collectionName);
        const document = {
            _id: crypto.randomUUID(),
            ...data,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };
        items.push(document);
        await writeCollection(this.collectionName, items);
        return new JsonDocument(this, document);
    }

    async deleteMany(filter = {}) {
        const items = await readCollection(this.collectionName);
        const filtered = items.filter((item) => !Object.entries(filter).every(([key, value]) => item[key] === value));
        await writeCollection(this.collectionName, filtered);
        return filtered;
    }

    async findByIdAndUpdate(id, update) {
        const items = await readCollection(this.collectionName);
        const index = items.findIndex((item) => item._id === id);
        if (index === -1) {
            return null;
        }

        items[index] = { ...items[index], ...update, updatedAt: new Date().toISOString() };
        await writeCollection(this.collectionName, items);
        return new JsonDocument(this, items[index]);
    }
}

function createModel(collectionName) {
    return new JsonModel(collectionName);
}

module.exports = { createModel };
