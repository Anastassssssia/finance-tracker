import React from 'react';

const DeleteAlert = ({content, onDelete}) => {
  return (
    <div>
      <p>{content}</p>

      <div className="modal-footer">
        <button
          type="button"
          className="btn btn-add btn-add-fill"
          onClick={onDelete}
        >
          Видалити
        </button>
      </div>
    </div>
  )
};

export default DeleteAlert;