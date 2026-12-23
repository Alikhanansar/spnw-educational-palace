const mongoose = require('mongoose');

const cropCoordinatesSchema = new mongoose.Schema(
  {
    bgX: { type: Number, min: 0, max: 100, default: 50 },
    bgY: { type: Number, min: 0, max: 100, default: 20 },
    bgSize: { type: String, trim: true, default: 'cover' },
  },
  { _id: false }
);

const teacherSchema = new mongoose.Schema(
  {
    externalId: {
      type: String,
      trim: true,
      index: true,
    },
    facultyGroup: {
      type: String,
      enum: {
        values: ['director', 'male', 'female'],
        message: 'facultyGroup must be director, male, or female',
      },
      default: 'male',
      index: true,
    },
    number: {
      type: String,
      trim: true,
      maxlength: 10,
    },
    name: {
      type: String,
      required: [true, 'Teacher name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    role: {
      type: String,
      required: [true, 'Role is required'],
      trim: true,
      maxlength: [120, 'Role cannot exceed 120 characters'],
    },
    designation: {
      type: String,
      trim: true,
      maxlength: [120, 'Designation cannot exceed 120 characters'],
    },
    department: {
      type: String,
      trim: true,
      maxlength: [140, 'Department cannot exceed 140 characters'],
    },
    qualification: {
      type: String,
      trim: true,
      maxlength: [160, 'Qualification cannot exceed 160 characters'],
    },
    gender: {
      type: String,
      enum: ['male', 'female'],
      default: 'male',
    },
    category: {
      type: String,
      enum: ['english', 'computer', 'special'],
      default: 'english',
      index: true,
    },
    categoryLabel: {
      type: String,
      trim: true,
      default: 'English Language',
      maxlength: [60, 'Category label cannot exceed 60 characters'],
    },
    bio: {
      type: String,
      required: [true, 'Short bio is required'],
      trim: true,
      maxlength: [1000, 'Short bio cannot exceed 1000 characters'],
    },
    excerpt: {
      type: String,
      trim: true,
      maxlength: [1000, 'Excerpt cannot exceed 1000 characters'],
    },
    fullBiography: {
      type: String,
      trim: true,
      maxlength: [5000, 'Full biography cannot exceed 5000 characters'],
    },
    specialties: {
      type: String,
      trim: true,
      default: 'General Instruction',
      maxlength: [200, 'Specialties cannot exceed 200 characters'],
    },
    image: {
      type: String,
      trim: true,
      default: '/images/classrooms/class.jpeg',
    },
    imagePublicId: {
      type: String,
      trim: true,
      default: '',
    },
    fallbackImage: {
      type: String,
      trim: true,
      default: '/images/classrooms/class.jpeg',
    },
    cropCoordinates: {
      type: cropCoordinatesSchema,
      default: () => ({ bgX: 50, bgY: 20, bgSize: 'cover' }),
    },
    iconType: {
      type: String,
      enum: [
        'screen',
        'book',
        'headphones',
        'speech',
        'chat',
        'award',
        'pen',
        'badge',
        'desktop',
        'laptop',
        'code',
        'server',
        'database',
        'palette',
        'mic',
        'cap',
        'pentool',
        'quill',
      ],
      default: 'book',
    },
    displayOrder: {
      type: Number,
      default: 0,
      index: true,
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

teacherSchema.index({ facultyGroup: 1, displayOrder: 1 });
teacherSchema.index({ name: 'text', role: 'text', specialties: 'text' });

module.exports = mongoose.model('Teacher', teacherSchema);
