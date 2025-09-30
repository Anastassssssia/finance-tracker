import React, { useState } from 'react';
import Input from '../Inputs/Input';
import EmojiPickerPopup from '../layouts/EmojiPickerPopup';

const AddIncomeForm = ({onAddIncome}) => {
  const [income, setIcome] = useState({
    source: "",
    amount: "",
    date: "",
    icon: "",
  });

  const handleChange = (key, value) => setIcome({...income, [key]: value});

  return (
    <div>
        <EmojiPickerPopup
            icon={income.icon}
            onSelect={(selectedIcon) => handleChange("icon", selectedIcon)}
        />

        <Input
            value={income.source}
            onChange={({target}) => handleChange("source", target.value)}
            label="Джерело доходу"
            placeholder="Фріланс, зарплата тощо"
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
                onClick={() => onAddIncome(income)}
            >
                Додати дохід
            </button>
        </div>
    </div>
  )
};

export default AddIncomeForm;