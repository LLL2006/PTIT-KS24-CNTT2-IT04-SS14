import React, { Component } from 'react'

interface IState {
    userName: string;
}

export default class Exersice01 extends Component<0, IState>{
    constructor(props: 0) {
        super(props);
        this.state = {
            userName : ""
        }
    }

    componentDidMount() {
        this.setState({userName: "Bùi Đức Lợi"});
    }

  render() {
    return (
      <div><h2>Tôi là {this.state.userName}</h2></div>
    )
  }
}
