const mongoose = require('mongoose');

const ALLOWED_CATEGORIES = ['classrooms', 'events', 'students', 'teachers', 'campus'];

const galleryItemSchema = new mongoose.Schema(
  {
    externalId: {
      type: String,
      trim: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, 'Gallery item title is required'],
      trim: true,
      minlength: [2, 'Title must be at least 2 characters'],
      maxlength: [160, 'Title cannot exceed 160 characters'],
    },
    caption: {
      type: String,
      required: [true, 'Caption is required'],
      trim: true,
      maxlength: [80, 'Caption cannot exceed 80 characters'],
    },
    category: {
      type: String,
      enum: {
        values: ALLOWED_CATEGORIES,
        message: 'Invalid gallery category',
      },
      required: [true, 'Primary category is required'],
      index: true,
    },
    categories: {
      type: [
        {
          type: String,
          enum: ALLOWED_CATEGORIES,
        },
      ],
      default: undefined,
    },
    image: {
      type: String,
      required: [true, 'Image URL is required'],
      trim: true,
    },
    imagePublicId: {
      type: String,
      trim: true,
      default: '',
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },
    location: {
      type: String,
      trim: true,
      default: 'SPNW Educational Palace',
      maxlength: [160, 'Location cannot exceed 160 characters'],
    },
    displayOrder: {
      type: Number,
      default: 0,
      index: true,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

galleryItemSchema.pre('validate', function syncCategories(next) {
  if (!this.categories || this.categories.length === 0) {
    if (this.category) {
      this.categories = [this.category];
    }
  } else if (this.category && !this.categories.includes(this.category)) {
    this.categories = [this.category, ...this.categories];
  }
  next();
});

galleryItemSchema.index({ categories: 1, displayOrder: 1 });

module.exports = mongoose.model('GalleryItem', galleryItemSchema);
