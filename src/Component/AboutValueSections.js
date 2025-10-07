import React from 'react';

const ValuesSection = () => {
  return (
    <div style={styles.valuesContainer}>
      <section style={styles.valuesHeader}>
        <h2>Our Values steward us to treat our customers, associates, and stakeholders with</h2>
      </section>

      <section style={styles.valuesBody}>
        <div style={styles.valuesContent}>
          <div style={styles.valueBox}>
            <div style={styles.valueHeader}>FAIRNESS</div>
            <p style={styles.valueText}>Unbiased in decisions and impartial in actions</p>
          </div>

          <div style={styles.valueBox}>
            <div style={styles.valueHeader}>INTEGRITY</div>
            <p style={styles.valueText}>Objectivity and honesty in every transaction</p>
          </div>

          <div style={styles.valueBox}>
            <div style={styles.valueHeader}>RESPECT</div>
            <p style={styles.valueText}>Recognition and dignity wherever it is due</p>
          </div>

          <div style={styles.valueBox}>
            <div style={styles.valueHeader}>SINCERITY</div>
            <p style={styles.valueText}>Realistic and reliable at all times</p>
          </div>

          <div style={styles.valueBox}>
            <div style={styles.valueHeader}>TRANSPARENCY</div>
            <p style={styles.valueText}>Open to suggestions, feedback, and ideas</p>
          </div>
        </div>
      </section>
    </div>
  );
};

const styles = {
  valuesContainer: {
    textAlign: 'center',
  },
  valuesHeader: {
    marginBottom: '2rem',
  },
  valuesBody: {
    display: 'flex',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
    padding: '2rem',
  },
  valuesContent: {
    display: 'flex',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: '15px',
  },
  valueBox: {
    position: 'relative',
    margin: '10px',
    padding: '20px',
    width: '200px',
    height: '300px',
    border: '3px solid #ccc',
    borderRadius: '15px',
    background: 'rgba(255, 255, 255, 0.7)',
    boxShadow: '0 0 15px rgba(0, 0, 0, 0.1)',
    transform: 'rotate(-10deg)',
    transition: 'transform 0.3s ease',
  },
  valueHeader: {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#333',
    position: 'absolute',
    top: '0',
    left: '0',
    transform: 'rotate(10deg)',
    padding: '10px',
  },
  valueText: {
    position: 'absolute',
    bottom: '10px',
    left: '10px',
    fontSize: '1.1rem',
    color: '#666',
    transform: 'rotate(-10deg)',
  },
};

export default ValuesSection;
