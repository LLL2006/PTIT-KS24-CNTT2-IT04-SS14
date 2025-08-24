import React from 'react';

export default class Exersice08 extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      email: '',
      matKhau: '',
      errors: {},
      message: '',
      messageType: '' // 'success' hoặc 'error'
    };
  }

  handleInputChange = (e) => {
    const { name, value } = e.target;
    this.setState({
      [name]: value,
      errors: { ...this.state.errors, [name]: '' }, 
      message: '', 
      messageType: ''
    });
  }

  validateForm = () => {
    const errors = {};
    const { email, matKhau } = this.state;

    if (!email.trim()) {
      errors.email = 'Email không được để trống';
    }

    if (!matKhau.trim()) {
      errors.matKhau = 'Mật khẩu không được để trống';
    }

    return errors;
  }

  checkLogin = (email, matKhau) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    return users.find(user => user.email === email && user.matKhau === matKhau);
  }

  handleSubmit = (e) => {
    e.preventDefault();
    
    const errors = this.validateForm();
    
    if (Object.keys(errors).length > 0) {
      this.setState({ errors });
      return;
    }

    const user = this.checkLogin(this.state.email, this.state.matKhau);
    
    if (user) {
      this.setState({
        message: 'Đăng nhập thành công',
        messageType: 'success',
        errors: {}
      });
      
      console.log('Đăng nhập thành công:', {
        tenSinhVien: user.tenSinhVien,
        email: user.email,
        soDienThoai: user.soDienThoai
      });
    } else {
      this.setState({
        message: 'Đăng nhập thất bại',
        messageType: 'error',
        errors: {}
      });
    }
  }

  render() {
    return (
      <div className="max-w-md mx-auto mt-10 p-6 bg-white border border-gray-200 rounded-lg shadow-sm">
        <h2 className="text-xl font-semibold text-center mb-6 text-gray-800">
          Đăng nhập tài khoản
        </h2>
        
        {this.state.message && (
          <div className={`mb-4 p-3 rounded border ${
            this.state.messageType === 'success' 
              ? 'bg-green-100 border-green-400 text-green-700'
              : 'bg-red-100 border-red-400 text-red-700'
          }`}>
            {this.state.message}
          </div>
        )}

        <form onSubmit={this.handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-700 text-sm mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={this.state.email}
              onChange={this.handleInputChange}
              className={`w-full px-3 py-2 border rounded-md bg-gray-50 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 ${
                this.state.errors.email ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Nhập email"
            />
            {this.state.errors.email && (
              <p className="text-red-500 text-xs mt-1">{this.state.errors.email}</p>
            )}
          </div>

          <div>
            <label className="block text-gray-700 text-sm mb-2">
              Mật khẩu
            </label>
            <input
              type="password"
              name="matKhau"
              value={this.state.matKhau}
              onChange={this.handleInputChange}
              className={`w-full px-3 py-2 border rounded-md bg-gray-50 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 ${
                this.state.errors.matKhau ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Nhập mật khẩu"
            />
            {this.state.errors.matKhau && (
              <p className="text-red-500 text-xs mt-1">{this.state.errors.matKhau}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors font-medium"
          >
            Đăng nhập
          </button>
        </form>

      </div>
    );
  }
}