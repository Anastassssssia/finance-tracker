import React from 'react';
import { 
    LuUtensils, 
    LuTrendingUp, 
    LuTrendingDown, 
    LuTrash2,
} from 'react-icons/lu';

const TransactionInfoCard = ({
    title, 
    icon, 
    date, 
    amount, 
    type, 
    hideDeleteBtn,
    onDelete
}) => {

  return (
    <div className="card-item">
        <div className="card-icon">
            {icon ? (
                <img src={icon} alt={title}/>
            ) : (
                <LuUtensils />
            )}
        </div>

        <div className="card-content">
            <div className="info-block">
                <p>{title}</p>
                <p className="date">{date}</p>
            </div>

            <div className="action-block">
                {!hideDeleteBtn && (
                    <button 
                        className="btn btn-delete" 
                        onClick={onDelete}
                    >
                        <LuTrash2 size={18}/>
                    </button>
                )}

                <div className={`amount-box ${type === 'income' ? 'income' : 'expense'}`}>
                    <h6>
                        {type === "income" ? "+" : "-"} {amount.toLocaleString('uk-UA')} грн
                    </h6>

                    {type === "income" ? <LuTrendingUp/> : <LuTrendingDown/>}
                </div>
            </div>
        </div>
    </div>
  )
};

export default TransactionInfoCard;