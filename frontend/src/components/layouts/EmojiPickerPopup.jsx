import React, { useState } from 'react';
import EmojiPicker from 'emoji-picker-react';
import { LuImage, LuX } from 'react-icons/lu';

const EmojiPickerPopup = ({icon, onSelect}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="emoji-box">
        <div 
            className="icon-btn" 
            onClick={() => setIsOpen(true)}
        >
            <div className="icon">
                {icon ? (
                    <img src={icon} alt="Icon"/>
                ) : (
                    <LuImage />
                )}
            </div>

            <p>{icon ? "Змінити іконку" : "Вибрати іконку"}</p>
        </div>

        {isOpen && (
            <div className="picker">
                <button className="close" onClick={() => setIsOpen(false)}>
                    <LuX/>
                </button>

                <EmojiPicker
                    open={isOpen}
                    onEmojiClick={(emoji) => onSelect(emoji?.imageUrl || "")}
                />
            </div>
        )}
    </div>
  )
};

export default EmojiPickerPopup;