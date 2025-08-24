import React, { Component } from 'react'

export default class Exersice03 extends Component {
  constructor(props) {
    super(props);
    this.state = {
      companyName: 'Rikkei Academy'
    };
  }

  handleChangeCompany = () => {
    this.setState({
      companyName: this.state.companyName === 'Rikkei Academy' ? 'Rikkei Soft' : 'Rikkei Academy'
    });
  };

  render() {
    return (
      <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
        <h2 style={{ fontSize: '18px', marginBottom: '15px', fontWeight: 'normal' }}>
          Company: {this.state.companyName}
        </h2>
        <button 
          onClick={this.handleChangeCompany}
          style={{
            padding: '8px 16px',
            fontSize: '14px',
            border: '1px solid #ccc',
            borderRadius: '4px',
            backgroundColor: '#f8f9fa',
            cursor: 'pointer',
            color: '#333'
          }}
        >
          Change state
        </button>
      </div>
    )
  }
}