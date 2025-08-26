import React, { Component } from "react";

type State = {
    count: number;
};

class Ex04 extends Component<{}, State> {
    constructor(props: {}) {
        super(props);
        this.state = {
            count: 0,
        };
    }

    handleClick = (): void => {
        this.setState((prevState) => ({
            count: prevState.count + 1,
        }));
    };

    render() {
        return (
            <div style={{ textAlign: "center", marginTop: "50px" }}>
                <h2>Số lần click: {this.state.count}</h2>
                <button onClick={this.handleClick}>Click me</button>
            </div>
        );
    }
}

export default Ex04;
