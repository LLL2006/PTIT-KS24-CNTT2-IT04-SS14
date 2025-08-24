import React from 'react';

export default class Exersice07 extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      tenSinhVien: '',
      email: '',
      matKhau: '',
      soDienThoai: '',
      errors: {},
      successMessage: ''
    };
    
    this.nameInputRef = React.createRef();
  }

  handleInputChange = (e) => {
    const { name, value } = e.target;
    this.setState({
      [name]: value,
      errors: { ...this.state.errors, [name]: '' }, 
      successMessage: '' 
    });
  }

  isEmailExists = (email) => {
    const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
    return existingUsers.some(user => user.email === email);
  }

  validateForm = () => {
    const errors = {};
    const { tenSinhVien, email, matKhau } = this.state;

    if (!tenSinhVien.trim()) {
      errors.tenSinhVien = 'Tên sinh viên không được để trống';
    }

    if (!email.trim()) {
      errors.email = 'Email không được để trống';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errors.email = 'Email không hợp lệ';
    } else if (this.isEmailExists(email)) {
      errors.email = 'Email đã tồn tại';
    }

    if (!matKhau.trim()) {
      errors.matKhau = 'Mật khẩu không được để trống';
    }

    return errors;
  }

  handleSubmit = (e) => {
    e.preventDefault();
    
    const errors = this.validateForm();
    
    if (Object.keys(errors).length > 0) {
      this.setState({ errors });
      return;
    }

    const newUser = {
      tenSinhVien: this.state.tenSinhVien,
      email: this.state.email,
      matKhau: this.state.matKhau,
      soDienThoai: this.state.soDienThoai,
      id: Date.now() 
    };

    const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
    existingUsers.push(newUser);
    localStorage.setItem('users', JSON.stringify(existingUsers));

    this.setState({
      tenSinhVien: '',
      email: '',
      matKhau: '',
      soDienThoai: '',
      errors: {},
      successMessage: 'Đăng ký tài khoản thành công'
    });

    setTimeout(() => {
      if (this.nameInputRef.current) {
        this.nameInputRef.current.focus();
      }
    }, 100);
  }

  render() {
    return (
      <div className="max-w-md mx-auto mt-10 p-6 bg-white border border-gray-200 rounded-lg shadow-sm">
        <h2 className="text-xl font-semibold text-center mb-6 text-gray-800">
          Đăng ký tài khoản
        </h2>
        
        {this.state.successMessage && (
          <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded">
            {this.state.successMessage}
          </div>
        )}

        <form onSubmit={this.handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-700 text-sm mb-2">
              Tên sinh viên
            </label>
            <input
              ref={this.nameInputRef}
              type="text"
              name="tenSinhVien"
              value={this.state.tenSinhVien}
              onChange={this.handleInputChange}
              className={`w-full px-3 py-2 border rounded-md bg-gray-50 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 ${
                this.state.errors.tenSinhVien ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {this.state.errors.tenSinhVien && (
              <p className="text-red-500 text-xs mt-1">{this.state.errors.tenSinhVien}</p>
            )}
          </div>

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
            />
            {this.state.errors.matKhau && (
              <p className="text-red-500 text-xs mt-1">{this.state.errors.matKhau}</p>
            )}
          </div>

          <div>
            <label className="block text-gray-700 text-sm mb-2">
              Số điện thoại
            </label>
            <input
              type="tel"
              name="soDienThoai"
              value={this.state.soDienThoai}
              onChange={this.handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors font-medium"
          >
            Đăng ký
          </button>
        </form>

        
      </div>
    );
  }
}