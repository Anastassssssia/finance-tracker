import React, { useState } from 'react';
import Input from '../Inputs/Input';
import EmojiPickerPopup from '../layouts/EmojiPickerPopup';

const AddExpenseForm = ({onAddExpense}) => {
  const [income, setIncome] = useState({
    category: '',
    amount: '',
    date: '',
    icon: '',
  });

  const handleChange = (key, value) => setIncome({...income, [key]: value});

  return (
    <div>
        <EmojiPickerPopup
            icon={income.icon}
            onSelect={(selectedIcon) => handleChange("icon", selectedIcon)}
        />

        <Input
            value={income.category}
            onChange={({target}) => handleChange("category", target.value)}
            label="Категорія"
            placeholder="Оренда, Продукти тощо"
            type="text"
        />

        <Input
            value={income.amount}
            onChange={({target}) => handleChange("amount", target.value)}
            label="Сума"
            placeholder=""
            type="number"
        />

        <Input
            value={income.date}
            onChange={({target}) => handleChange("date", target.value)}
            label="Дата"
            placeholder=""
            type="date"
        />

        <div className="modal-footer">
            <button 
                type="button"
                className="btn btn-add btn-add-fill"
                onClick={() => onAddExpense(income)}
            >
                Додати витрату
            </button>
        </div>

    </div>
  )
};

export default AddExpenseForm;