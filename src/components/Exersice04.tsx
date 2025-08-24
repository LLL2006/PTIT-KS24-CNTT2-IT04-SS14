import React, { Component } from 'react'

export default class Exersice04 extends Component {
  constructor(props) {
    super(props);
    this.state = {
      Slogan: 'Học code để đi làm'
    };
  }

  handleChangeSlogan = () => {
    this.setState({
      Slogan: "Học code sẽ thành công. Cố lên!"
    });
  };

  shouldComponentUpdate(){
      return false;
  }

  render() {
    return (
      <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
        <h2 style={{ fontSize: '18px', marginBottom: '15px', fontWeight: 'normal' }}>
          Slogan: {this.state.Slogan}
        </h2>
        <button 
          onClick={this.handleChangeSlogan}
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