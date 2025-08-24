import React from 'react';

export default class Exersice06 extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      gender: '',
      submittedGender: ''
    };
  }

  handleRadioChange = (e) => {
    this.setState({
      gender: e.target.value
    });
  };

  handleSubmit = (e) => {
    e.preventDefault(); 
    this.setState({
      submittedGender: this.state.gender
    });
  };

  render() {
    return (
      <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
        <form onSubmit={this.handleSubmit}>
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>
              Giới tính:{this.state.submittedGender}
            </label>
            
            <div style={{ marginBottom: '8px' }}>
              <input
                type="radio"
                id="male"
                name="gender"
                value="Nam"
                checked={this.state.gender === 'Nam'}
                onChange={this.handleRadioChange}
                style={{ marginRight: '8px' }}
              />
              <label htmlFor="male">Nam</label>
            </div>

            <div style={{ marginBottom: '8px' }}>
              <input
                type="radio"
                id="female"
                name="gender"
                value="Nữ"
                checked={this.state.gender === 'Nữ'}
                onChange={this.handleRadioChange}
                style={{ marginRight: '8px' }}
              />
              <label htmlFor="female">Nữ</label>
            </div>

            <div style={{ marginBottom: '15px' }}>
              <input
                type="radio"
                id="other"
                name="gender"
                value="Khác"
                checked={this.state.gender === 'Khác'}
                onChange={this.handleRadioChange}
                style={{ marginRight: '8px' }}
              />
              <label htmlFor="other">Khác</label>
            </div>
          </div>

          <button 
            type="submit" 
            style={{ 
              padding: '8px 16px',
              backgroundColor: '#f0f0f0',
              border: '1px solid #ccc',
              cursor: 'pointer'
            }}
          >
            Submit
          </button>
        </form>

      </div>
    );
  }
}
