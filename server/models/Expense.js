const mongoose = require('mongoose');

// The shape of one expense, with rules for each field
const expenseSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, 'Title is required'], trim: true, maxlength: 100 },
    amount: { type: Number, required: [true, 'Amount is required'], min: [0.01, 'Amount must be more than 0'] },
        category: {
      type: String,
      enum: {
        values: ['Food', 'Travel', 'Study', 'Bills', 'Other'],
        message: 'Category must be Food, Travel, Study, Bills or Other',
      },
      required: [true, 'Category is required'],
      default: 'Other',
    },
    date: { type: Date, required: [true, 'Date is required'] },
    note: { type: String, trim: true, maxlength: 300 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Expense', expenseSchema);