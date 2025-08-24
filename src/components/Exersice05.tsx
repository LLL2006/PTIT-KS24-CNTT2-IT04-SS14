import React from 'react';

export default class Exersice05 extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      productCode: '',
      productName: '',
      price: '',
      quantity: ''
    };
  }

  handleInputChange = (e) => {
    const { name, value } = e.target;
    this.setState({
      [name]: value
    });
  }

  handleSubmit = (e) => {
    e.preventDefault();
    
    const product = {
      productCode: this.state.productCode,
      productName: this.state.productName,
      price: parseInt(this.state.price) || 0,
      quantity: parseInt(this.state.quantity) || 0
    };

    console.log(product);
  }

  render() {
    return (
      <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
        <h2 style={{ fontSize: '18px', marginBottom: '15px' }}>Thêm mới sản phẩm</h2>
        
        <form onSubmit={this.handleSubmit}>
          <div style={{ marginBottom: '8px' }}>
            <label style={{ display: 'inline-block', width: '100px' }}>Mã sản phẩm:</label>
            <input
              type="text"
              name="productCode"
              value={this.state.productCode}
              onChange={this.handleInputChange}
              placeholder="Nhập mã sản phẩm"
              style={{ padding: '2px 4px', width: '150px' }}
            />
          </div>

          <div style={{ marginBottom: '8px' }}>
            <label style={{ display: 'inline-block', width: '100px' }}>Tên sản phẩm:</label>
            <input
              type="text"
              name="productName"
              value={this.state.productName}
              onChange={this.handleInputChange}
              placeholder="Nhập tên sản phẩm"
              style={{ padding: '2px 4px', width: '150px' }}
            />
          </div>

          <div style={{ marginBottom: '8px' }}>
            <label style={{ display: 'inline-block', width: '100px' }}>Giá:</label>
            <input
              name="price"
              value={this.state.price}
              onChange={this.handleInputChange}
              placeholder="Nhập giá"
              style={{ padding: '2px 4px', width: '150px' }}
            />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'inline-block', width: '100px' }}>Số lượng:</label>
            <input
              type="number"
              name="quantity"
              value={this.state.quantity}
              onChange={this.handleInputChange}
              placeholder="Nhập số lượng"
              style={{ padding: '2px 4px', width: '150px' }}
            />
          </div>

          <button type="submit" style={{ padding: '4px 8px' }}>
            Submit
          </button>
        </form>
      </div>
    );
  }
}

