import React from 'react';
import styles from '../../styles/MetricCard.module.css';
import Icon from './Icon';

const MetricCard = ({ title, value, icon, trend }) => {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.iconContainer}>
          <Icon name={icon} className={styles.icon} />
        </div>
        <span className={styles.title}>{title}</span>
      </div>
      
      <div className={styles.content}>
        <h3 className={styles.value}>{value}</h3>
        {trend && (
          <span className={trend > 0 ? styles.positive : styles.negative}>
            {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
          </span>
        )}
      </div>
    </div>
  );
};

export default MetricCard;