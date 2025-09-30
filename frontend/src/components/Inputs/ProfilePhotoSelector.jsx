import React, { useState, useRef } from 'react';
import {LuUser, LuUpload, LuTrash} from "react-icons/lu";
import userPhoto from '../../assets/images/user.png';

const ProfilePhotoSelector = ({image, setImage}) => {
    const inputRef = useRef(null);
    const [previewUrl, setPreviewUrl] = useState(null);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if(file) {
            setImage(file);

            const preview = URL.createObjectURL(file);
            setPreviewUrl(preview);
        }
    };

    const handleRemoveImage = () => {
        setImage(null);
        setPreviewUrl(null);
    };

    const onChooseFile = () => {
        inputRef.current.click();
    };

  return (
    <div className="photo-container">
        <input
            type="file" accept="image/*"
            ref={inputRef} onChange={handleImageChange}
            className="hidden"
        />

        {!image ? (
            <div className="photo-box">
                <img src={userPhoto} className="user-image"/>
                <button type="button" className="btn-upload" onClick={onChooseFile}>
                    <LuUpload/>
                </button>
            </div>
        ) : (
            <div className="photo-preview">
                <img src={previewUrl} alt="profile photo" className="img-preview" />
                <button type="bytton" className="btn-remove" onClick={handleRemoveImage}>
                    <LuTrash/>
                </button>
            </div>
        )}
    </div>
  )
};

export default ProfilePhotoSelector;