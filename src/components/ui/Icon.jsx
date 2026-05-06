import React from 'react';
import sprite from '../../assets/icons.svg';

const Icon = ({ name, className = "w-5 h-5", ...props }) => {
  return (
    <svg className={className} {...props}>
      {/* Referencia al ID del symbol dentro del SVG global */}
      <use href={`${sprite}#${name}`} />
    </svg>
  );
};

export default Icon;